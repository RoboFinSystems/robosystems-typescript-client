'use client'

/**
 * Follows an operation over `/v1/operations/{id}/status` once its stream is
 * gone. A stream that drops says nothing about the operation, which runs on
 * regardless, so every client that waits on one asks here for the outcome.
 */

import { getOperationStatus } from '../sdk/sdk.gen'
import { describeEnvelopeError, restCallOptions, type RestCallConfig } from './rest'

export const DEFAULT_POLL_INTERVAL_MS = 2000

// `/status` has to keep failing for this long, over at least this many tries,
// before the outcome counts as unknown: a network gap must not lose an
// operation that is still going, and a suspended machine must get to ask again.
const MAX_POLL_FAILURE_MS = 60_000
/** A 4xx about the moment, not the operation: a timed-out request, a rate limit. */
const TRANSIENT_4XX = new Set([408, 429])
const MIN_POLL_FAILURES = 3

/** The outcome could not be learned: neither the stream nor `/status` gave one. */
export class OperationOutcomeUnknownError extends Error {
  constructor(message: string, options: { cause?: unknown } = {}) {
    super(message, options.cause === undefined ? undefined : { cause: options.cause })
    this.name = 'OperationOutcomeUnknownError'
  }
}

/** A `/status` answer whose `status` is final. */
export interface SettledStatus extends Record<string, any> {
  status: 'completed' | 'failed' | 'cancelled'
}

export interface FollowStatusOptions {
  /** What the messages call the thing followed, e.g. `Operation`. */
  label: string
  /** Why the stream could not give the outcome; folded into the messages. */
  streamError: unknown
  intervalMs?: number
  /** Ends the wait at once, rejecting with the signal's reason. */
  signal?: AbortSignal
  /** The API's message for a state that is not final. */
  onMessage?: (message: string) => void
}

const SETTLED = new Set(['completed', 'failed', 'cancelled'])

/** Internal: an answer that asking again would not change. */
class PollAbort extends Error {}

/**
 * Poll `/status` until the operation settles. Rejects with
 * {@link OperationOutcomeUnknownError} when the API refuses the check, when
 * the check has failed for a minute without one answer, or when the operation is paused for an answer that
 * polling will not bring.
 */
export async function followOperationStatus(
  config: RestCallConfig,
  operationId: string,
  options: FollowStatusOptions
): Promise<SettledStatus> {
  const { label, signal } = options
  const interval = options.intervalMs ?? DEFAULT_POLL_INTERVAL_MS
  const stream = `${label} stream failed (${describeError(options.streamError)})`
  let consecutiveFailures = 0
  let failingSince = 0

  for (;;) {
    signal?.throwIfAborted()
    const askedAt = Date.now()
    let status: Record<string, any>
    try {
      status = await untilAborted(readStatus(config, operationId, signal), signal)
      consecutiveFailures = 0
    } catch (error) {
      signal?.throwIfAborted()
      if (error instanceof PollAbort) {
        throw new OperationOutcomeUnknownError(
          `${stream}; status check failed (${error.message})`,
          { cause: error }
        )
      }
      if (consecutiveFailures === 0) failingSince = askedAt
      consecutiveFailures += 1
      if (
        consecutiveFailures >= MIN_POLL_FAILURES &&
        Date.now() - failingSince >= MAX_POLL_FAILURE_MS
      ) {
        throw new OperationOutcomeUnknownError(
          `${stream}; status polling failed (${describeError(error)})`,
          { cause: error }
        )
      }
      await sleep(interval, signal)
      continue
    }

    if (SETTLED.has(status.status)) return status as SettledStatus
    if (status.status === 'awaiting_input') {
      throw new OperationOutcomeUnknownError(`${stream}; the operation is awaiting input`)
    }
    if (status.message) options.onMessage?.(status.message)
    await sleep(interval, signal)
  }
}

async function readStatus(
  config: RestCallConfig,
  operationId: string,
  signal?: AbortSignal
): Promise<Record<string, any>> {
  const response = await getOperationStatus({
    ...(await restCallOptions(config, { signal })),
    path: { operation_id: operationId },
  })
  if (response.error || !response.data) {
    const httpStatus = response.response?.status
    const detail = describeEnvelopeError(response.error)
    // A definitive 4xx (expired, not ours, unauthenticated) ends the wait;
    // anything else is transient and asked again.
    if (
      httpStatus !== undefined &&
      httpStatus >= 400 &&
      httpStatus < 500 &&
      !TRANSIENT_4XX.has(httpStatus)
    ) {
      throw new PollAbort(`${httpStatus}: ${detail}`)
    }
    throw new Error(detail)
  }
  const data = response.data as Record<string, any>
  if (typeof data.status !== 'string') throw new Error('the answer carries no status')
  return data
}

/** `work`, or the signal's reason as soon as it aborts, whatever `work` does. */
function untilAborted<T>(work: Promise<T>, signal?: AbortSignal): Promise<T> {
  if (!signal) return work
  return new Promise<T>((resolve, reject) => {
    const onAbort = () => reject(signal.reason)
    if (signal.aborted) onAbort()
    else signal.addEventListener('abort', onAbort, { once: true })
    work.then(resolve, reject).finally(() => signal.removeEventListener('abort', onAbort))
  })
}

async function sleep(ms: number, signal?: AbortSignal): Promise<void> {
  let timer: ReturnType<typeof setTimeout> | undefined
  try {
    await untilAborted(
      new Promise<void>((resolve) => {
        timer = setTimeout(resolve, ms)
      }),
      signal
    )
  } finally {
    clearTimeout(timer)
  }
}

const describeError = (err: unknown): string => (err instanceof Error ? err.message : String(err))
