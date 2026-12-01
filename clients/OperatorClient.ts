'use client'

/**
 * Enhanced AI Operator Client with SSE support
 * Provides intelligent operator execution with automatic strategy selection
 */

import { autoSelectOperator, executeSpecificOperator, getOperationStatus } from '../sdk/sdk.gen'
import type { AutoSelectOperatorData, ExecuteSpecificOperatorData } from '../sdk/types.gen'
import type { TokenProvider } from './graphql/client'
import { restCallOptions } from './rest'
import { EventType, SSEClient } from './SSEClient'

export interface OperatorQueryRequest {
  message: string
  history?: Array<{ role: string; content: string }>
  context?: Record<string, any>
  mode?: 'quick' | 'standard' | 'extended' | 'streaming'
  enableRag?: boolean
  forceExtendedAnalysis?: boolean
  /**
   * Groups the run with the earlier runs of one conversation. Mint any
   * URL-safe token (a UUID) on the first question and send it with each
   * follow-up; with no `history` given, the server seeds the run from the
   * thread's own record. Runs list by thread under the graph's audit
   * (`listOperatorThreads`, `listOperatorRuns`, `getOperatorRun`).
   */
  threadId?: string
}

export interface OperatorOptions {
  mode?: 'auto' | 'sync' | 'async'
  maxWait?: number
  onProgress?: (message: string, percentage?: number) => void
  /**
   * Interval between `/v1/operations/{id}/status` polls while the client
   * follows a queued run it could not open an SSE stream for. Defaults to
   * 2000 ms; only the fallback path uses it.
   */
  pollIntervalMs?: number
}

export interface OperatorResult {
  content: string
  operator_used: string
  mode_used: 'quick' | 'standard' | 'extended' | 'streaming'
  metadata?: Record<string, any>
  tokens_used?: {
    prompt_tokens: number
    completion_tokens: number
    total_tokens: number
  }
  confidence_score?: number
  execution_time?: number
  timestamp?: string
  /**
   * Present when the API reports a failed run inside an otherwise successful
   * response (credit pre-flight, operator timeouts, cancelled runs). `content`
   * then carries the explanation rather than an answer.
   */
  error_details?: Record<string, any>
  /**
   * The run's operation id: the key of its record under the graph's audit
   * (`getOperatorRun`) and of every mutation it made.
   */
  operation_id?: string
}

export interface QueuedOperatorResponse {
  status: 'queued'
  operation_id: string
  message: string
  sse_endpoint?: string
}

export interface OperatorClientConfig {
  baseUrl: string
  credentials?: 'include' | 'same-origin' | 'omit'
  headers?: Record<string, string>
  /**
   * Static JWT captured at construction. Prefer `tokenProvider` in the
   * browser — see `SSEConfig` for why a captured token goes stale.
   */
  token?: string
  /**
   * Consulted on every SSE connect so a rotated JWT keeps the progress
   * stream authenticated. Wins over `token` when both are set.
   */
  tokenProvider?: TokenProvider
  /** REST request timeout in milliseconds (default 60s). */
  timeout?: number
}

const DEFAULT_POLL_INTERVAL_MS = 2000

// Consecutive `/status` failures tolerated before the polling fallback gives
// up: one transient network error must not lose a run that is still going.
const MAX_CONSECUTIVE_POLL_FAILURES = 3

const sleep = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms))

const describeError = (err: unknown): string => (err instanceof Error ? err.message : String(err))

/**
 * Text for the `error` slot of a generated-client envelope: a thrown `Error`
 * (network failure — the client returns those rather than throwing), an API
 * body with `detail`, or whatever else came back.
 */
const describeEnvelopeError = (err: unknown): string => {
  if (err instanceof Error) return err.message
  if (err && typeof err === 'object' && 'detail' in err) return describeDetail((err as any).detail)
  if (err === undefined || err === null) return 'empty response'
  return typeof err === 'string' ? err : JSON.stringify(err)
}

/**
 * A FastAPI `detail`: a string, an object such as the 402 credit refusal
 * (`{code, message, ...}`), or a 422's list of validation errors.
 */
const describeDetail = (detail: unknown): string => {
  if (typeof detail === 'string') return detail
  if (Array.isArray(detail)) {
    return detail
      .map((d) => (d && typeof d === 'object' && 'msg' in d ? d.msg : String(d)))
      .join('; ')
  }
  if (detail && typeof detail === 'object' && 'message' in detail) {
    return String((detail as any).message)
  }
  return JSON.stringify(detail)
}

/**
 * Shape an operator payload — the sync 200 body, the `operation_completed`
 * event, or the `/status` `result` — into the public result type. All three
 * carry the same fields, so one mapper keeps them consistent.
 */
function toOperatorResult(data: Record<string, any>, operationId?: string): OperatorResult {
  const result: OperatorResult = {
    content: data.content ?? '',
    operator_used: data.operator_used || 'unknown',
    mode_used: data.mode_used || 'standard',
    metadata: data.metadata,
    tokens_used: data.tokens_used,
    confidence_score: data.confidence_score,
    execution_time: data.execution_time,
    timestamp: data.timestamp || new Date().toISOString(),
  }
  if (data.error_details) {
    result.error_details = data.error_details
  }
  const runId = operationId || data.operation_id
  if (typeof runId === 'string' && runId) {
    result.operation_id = runId
  }
  return result
}

/**
 * An operator request the API refused — 402 (credits), 403, 404, 422, 500 —
 * or one that never reached it (`status` undefined). `detail` is the
 * server's `detail` field, or the network error.
 */
export class OperatorRequestError extends Error {
  constructor(
    message: string,
    public status: number | undefined,
    public detail: unknown
  ) {
    super(message)
    this.name = 'OperatorRequestError'
  }
}

function throwIfRequestFailed(response: { error?: unknown; response?: Response }): void {
  if (response.error === undefined) return
  const status = response.response?.status
  const error = response.error as any
  const detail = error instanceof Error ? error : (error?.detail ?? error)
  throw new OperatorRequestError(
    `Operator request failed${status ? ` (${status})` : ''}: ${describeEnvelopeError(response.error)}`,
    status,
    detail
  )
}

/** Internal: a `/status` verdict that must not be retried. */
class PollAbort extends Error {}

export class OperatorClient {
  /** The streams of the runs being followed, one per run. */
  private sseClients = new Set<SSEClient>()
  /** Streams `close()` ended: their runs reject rather than poll on. */
  private closedByCaller = new WeakSet<SSEClient>()
  private config: OperatorClientConfig

  constructor(config: OperatorClientConfig) {
    this.config = config
  }

  /**
   * Execute operator query with automatic operator selection
   */
  async executeQuery(
    graphId: string,
    request: OperatorQueryRequest,
    options: OperatorOptions = {}
  ): Promise<OperatorResult> {
    const data: AutoSelectOperatorData = {
      url: '/v1/graphs/{graph_id}/operator' as const,
      path: { graph_id: graphId },
      body: {
        message: request.message,
        history: request.history,
        context: request.context,
        mode: request.mode,
        enable_rag: request.enableRag,
        force_extended_analysis: request.forceExtendedAnalysis,
        thread_id: request.threadId,
      },
    }

    const response = await autoSelectOperator({
      ...(await restCallOptions(this.config)),
      ...data,
    })
    throwIfRequestFailed(response)
    return this.settle(response.data, options)
  }

  /**
   * Execute specific operator type
   */
  async executeOperator(
    graphId: string,
    operatorType: string,
    request: OperatorQueryRequest,
    options: OperatorOptions = {}
  ): Promise<OperatorResult> {
    const data: ExecuteSpecificOperatorData = {
      url: '/v1/graphs/{graph_id}/operator/{operator_type}' as const,
      path: { graph_id: graphId, operator_type: operatorType },
      body: {
        message: request.message,
        history: request.history,
        context: request.context,
        mode: request.mode,
        enable_rag: request.enableRag,
        force_extended_analysis: request.forceExtendedAnalysis,
        thread_id: request.threadId,
      },
    }

    const response = await executeSpecificOperator({
      ...(await restCallOptions(this.config)),
      ...data,
    })
    throwIfRequestFailed(response)
    return this.settle(response.data, options)
  }

  /**
   * Resolve an operator endpoint response: a sync 200 body is the result, a
   * 202 with an `operation_id` is followed to completion.
   */
  private async settle(responseData: any, options: OperatorOptions): Promise<OperatorResult> {
    // Immediate response (sync execution)
    if (responseData?.content !== undefined && responseData?.operator_used) {
      return toOperatorResult(responseData)
    }

    // Queued response (async background task execution)
    if (responseData?.operation_id) {
      const queuedResponse = responseData as QueuedOperatorResponse

      // If user doesn't want to wait, throw with queue info
      if (options.maxWait === 0) {
        throw new QueuedOperatorError(queuedResponse)
      }

      return this.waitForOperatorCompletion(queuedResponse.operation_id, options)
    }

    // Unexpected response format
    throw new Error('Unexpected response format from operator endpoint')
  }

  private async waitForOperatorCompletion(
    operationId: string,
    options: OperatorOptions
  ): Promise<OperatorResult> {
    const sseClient = new SSEClient(this.config)
    this.sseClients.add(sseClient)

    try {
      await sseClient.connect(operationId)
    } catch (streamError) {
      // The run is already queued and finishes whether or not anyone is
      // watching, so a stream that cannot open — a revoked token, a proxy
      // that will not hold the connection, the per-user connection cap —
      // must not lose the result. Follow the operation over `/status`,
      // which rides the regular REST auth path, instead.
      this.sseClients.delete(sseClient)
      return this.pollForCompletion(operationId, options, streamError)
    }

    return new Promise((resolve, reject) => {
      let result: OperatorResult | null = null
      let settled = false

      const finish = () => {
        settled = true
        this.sseClients.delete(sseClient)
        sseClient.close()
      }

      // The stream ended before a terminal event: a reconnect that failed
      // before opening, retries exhausted, the server's own stream `error`
      // (the per-user connection cap among them), or this client being
      // closed. The SSE client clears its listeners as it closes, so without
      // this the promise would never settle. The run finishes whether or not
      // anyone watches, so a dropped stream follows it over `/status` instead.
      const followByPolling = (streamError: Error) => {
        if (settled) return
        settled = true
        this.sseClients.delete(sseClient)
        if (this.closedByCaller.has(sseClient)) {
          reject(new OperatorRunError('Operator client closed', 'cancelled', []))
          return
        }
        this.pollForCompletion(operationId, options, streamError).then(resolve, reject)
      }

      sseClient.on('closed', () => {
        followByPolling(new Error('the stream closed before the run finished'))
      })

      // A stream-level failure, not a run failure (those arrive as
      // `operation_error`); the SSE client closes right after emitting it.
      sseClient.on('error', (error) => {
        followByPolling(new Error(error?.error || error?.message || 'stream error'))
      })

      // Listen for progress events
      sseClient.on(EventType.OPERATION_PROGRESS, (data) => {
        options.onProgress?.(data.message, data.progress_percentage)
      })

      // Listen for agent-specific events
      sseClient.on('operator_started' as EventType, (data) => {
        options.onProgress?.(`Operator ${data.operator_type} started`, 0)
      })

      sseClient.on('operator_initialized' as EventType, (data) => {
        options.onProgress?.(`${data.agent_name} initialized`, 10)
      })

      sseClient.on('progress' as EventType, (data) => {
        options.onProgress?.(data.message, data.percentage)
      })

      sseClient.on('operator_completed' as EventType, (data) => {
        result = toOperatorResult(data, operationId)
        finish()
        resolve(result)
      })

      // Fallback to generic completion event
      sseClient.on(EventType.OPERATION_COMPLETED, (data) => {
        if (!result) {
          result = toOperatorResult(data.result || data, operationId)
          finish()
          resolve(result)
        }
      })

      sseClient.on(EventType.OPERATION_ERROR, (error) => {
        finish()
        reject(
          new OperatorRunError(
            error.message || error.error,
            'failed',
            readWrites(error.error_details)
          )
        )
      })

      sseClient.on(EventType.OPERATION_CANCELLED, () => {
        finish()
        reject(new OperatorRunError('Agent execution cancelled', 'cancelled', []))
      })
    })
  }

  /**
   * Follow a queued run over `/v1/operations/{id}/status` until it settles.
   * Used when the SSE stream could not be opened; `streamError` is folded
   * into the failure message if polling cannot reach a verdict either.
   */
  private async pollForCompletion(
    operationId: string,
    options: OperatorOptions,
    streamError: unknown
  ): Promise<OperatorResult> {
    const interval = options.pollIntervalMs ?? DEFAULT_POLL_INTERVAL_MS
    const streamDetail = describeError(streamError)
    let consecutiveFailures = 0

    options.onProgress?.('Live progress unavailable — waiting for the result')

    for (;;) {
      let status: any
      try {
        const response = await getOperationStatus({
          ...(await restCallOptions(this.config)),
          path: { operation_id: operationId },
        })
        if (response.error || !response.data) {
          const httpStatus = response.response?.status
          const detail = describeEnvelopeError(response.error)
          // A definitive 4xx (expired, not ours, unauthenticated) ends the
          // wait; anything else is treated as transient and retried below.
          if (
            httpStatus !== undefined &&
            httpStatus >= 400 &&
            httpStatus < 500 &&
            httpStatus !== 429
          ) {
            throw new PollAbort(
              `Operator stream failed (${streamDetail}); status check failed (${httpStatus}: ${detail})`
            )
          }
          throw new Error(detail)
        }
        status = response.data
        consecutiveFailures = 0
      } catch (pollError) {
        if (pollError instanceof PollAbort) {
          throw new Error(pollError.message, { cause: pollError })
        }
        consecutiveFailures += 1
        if (consecutiveFailures >= MAX_CONSECUTIVE_POLL_FAILURES) {
          throw new Error(
            `Operator stream failed (${streamDetail}); status polling failed (${describeError(pollError)})`,
            { cause: pollError }
          )
        }
        await sleep(interval)
        continue
      }

      switch (status.status) {
        case 'completed':
          return toOperatorResult(status.result || {}, operationId)
        case 'failed':
          throw new OperatorRunError(
            status.error || status.message || 'Operator run failed',
            'failed',
            readWrites(status)
          )
        case 'cancelled':
          throw new OperatorRunError(
            'Agent execution cancelled',
            'cancelled',
            readWrites(status.result)
          )
        default:
          if (status.message) {
            options.onProgress?.(status.message)
          }
          await sleep(interval)
      }
    }
  }

  /**
   * Convenience method for simple operator queries with auto-selection
   */
  async query(
    graphId: string,
    message: string,
    context?: Record<string, any>
  ): Promise<OperatorResult> {
    return this.executeQuery(graphId, { message, context }, { mode: 'auto' })
  }

  /**
   * Close the streams of every run this client is following. Each of those
   * runs rejects with `OperatorRunError` (`cancelled`); the runs themselves
   * go on server-side.
   */
  close(): void {
    const sseClients = [...this.sseClients]
    this.sseClients.clear()
    for (const sseClient of sseClients) {
      // Marked first: the run reads the mark as a deliberate close and
      // rejects instead of polling on.
      this.closedByCaller.add(sseClient)
      sseClient.close()
    }
  }
}

/**
 * A run that failed or was cancelled. `writes` lists what it had already
 * changed on the graph before it stopped, so a caller can show a receipt
 * rather than invite a retry that repeats them.
 */
export class OperatorRunError extends Error {
  constructor(
    message: string,
    public status: 'failed' | 'cancelled',
    public writes: Record<string, any>[]
  ) {
    super(message)
    this.name = 'OperatorRunError'
  }
}

const readWrites = (source: unknown): Record<string, any>[] => {
  const writes = (source as { writes?: unknown } | null | undefined)?.writes
  return Array.isArray(writes)
    ? writes.filter((w): w is Record<string, any> => !!w && typeof w === 'object')
    : []
}

/**
 * Error thrown when an operator run is queued and maxWait is 0
 */
export class QueuedOperatorError extends Error {
  constructor(public queueInfo: QueuedOperatorResponse) {
    super('Operator execution was queued')
    this.name = 'QueuedOperatorError'
  }
}
