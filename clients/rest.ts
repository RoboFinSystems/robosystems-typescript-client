'use client'

/**
 * Per-call transport options for the facades' REST calls.
 *
 * The generated ops default to the module-level `client` from
 * `../sdk/client.gen`, which knows nothing of a facade's own `baseUrl` or
 * credential. Facade REST calls (writes, Cypher queries, operator runs,
 * operation status) pass these options per call instead, so they reach
 * the same server, with the same credential, as the facade's GraphQL
 * reads. They still run through the shared client, so its `fetch`,
 * interceptors and default headers keep applying underneath. When that
 * client has no `fetch` of its own, the call brings the 429-replaying one,
 * so a facade built on its own retries the way `RoboSystemsClients` does.
 *
 * Every call carries a deadline: the facade's `timeout`, or
 * `DEFAULT_GRAPHQL_TIMEOUT_MS`, the same default as its GraphQL reads. It
 * bounds the whole call, body included. Only a 429 is replayed, so a call
 * that timed out is never sent again.
 */

import { client } from '../sdk/client.gen'
import type { GraphQLClientConfig } from './graphql/client'
import { authHeaderFor, DEFAULT_GRAPHQL_TIMEOUT_MS, resolveCredential } from './graphql/client'
import { createRetryingFetch } from './retry'

export interface RestCallOptions {
  baseUrl: string
  headers: Record<string, string>
  credentials?: 'include' | 'same-origin' | 'omit'
  signal?: AbortSignal
  fetch?: typeof fetch
}

export type RestCallConfig = Pick<
  GraphQLClientConfig,
  | 'baseUrl'
  | 'headers'
  | 'credentials'
  | 'token'
  | 'tokenProvider'
  | 'timeout'
  | 'maxRetries'
  | 'retryDelay'
>

export interface RestCallInit {
  /** The caller's own signal; the call ends at whichever fires first. */
  signal?: AbortSignal
  /**
   * `false` leaves the call without the deadline, for a stream that bounds
   * itself instead.
   */
  deadline?: boolean
}

const CREDENTIAL_HEADERS = new Set(['x-api-key', 'authorization'])

export async function restCallOptions(
  config: RestCallConfig,
  init: RestCallInit = {}
): Promise<RestCallOptions> {
  const headers: Record<string, string> = { ...(config.headers ?? {}) }
  const token = await resolveCredential(config)
  if (token) {
    // The resolved credential replaces any the static headers carry, so
    // exactly one is sent.
    for (const name of Object.keys(headers)) {
      if (CREDENTIAL_HEADERS.has(name.toLowerCase())) {
        delete headers[name]
      }
    }
    Object.assign(headers, authHeaderFor(token))
  }
  const options: RestCallOptions = { baseUrl: config.baseUrl.replace(/\/$/, ''), headers }
  // Set only when configured: an explicit `undefined` would override the
  // shared client's own `credentials`.
  if (config.credentials) {
    options.credentials = config.credentials
  }
  const signal = callSignal(config, init)
  if (signal) {
    options.signal = signal
  }
  // A fetch already on the shared client (the retrying one
  // `RoboSystemsClients` installs, or the caller's own) is left in charge.
  if (!client.getConfig().fetch) {
    options.fetch = createRetryingFetch({
      maxRetries: config.maxRetries,
      retryDelay: config.retryDelay,
    })
  }
  return options
}

function callSignal(config: RestCallConfig, init: RestCallInit): AbortSignal | undefined {
  if (init.deadline === false || typeof AbortSignal.timeout !== 'function') {
    return init.signal
  }
  const deadline = AbortSignal.timeout(config.timeout ?? DEFAULT_GRAPHQL_TIMEOUT_MS)
  if (!init.signal) {
    return deadline
  }
  return typeof AbortSignal.any === 'function'
    ? AbortSignal.any([init.signal, deadline])
    : init.signal
}

/** Per-call options plus an `Idempotency-Key` header when one is given. */
export function withIdempotencyKey(
  options: RestCallOptions,
  idempotencyKey?: string | null
): RestCallOptions {
  if (!idempotencyKey) {
    return options
  }
  return { ...options, headers: { ...options.headers, 'Idempotency-Key': idempotencyKey } }
}

/**
 * A facade REST call that failed: the API refused it (`status` is the HTTP
 * status), or it never got an answer (`status` is undefined: a network or
 * CORS failure, or the call's deadline). The message reads
 * `"<label> failed: <status> <detail>"`, or `"<label> failed: <error>"`
 * when no answer came.
 */
export class RoboSystemsApiError extends Error {
  /** The HTTP status, or undefined when no response came back. */
  status: number | undefined
  /**
   * The server's `detail` as sent: a string for nearly every refusal, an
   * object for the 402 credit refusal, a list for a 422. For a call that got
   * no answer, the error's message.
   */
  detail: unknown

  constructor(
    message: string,
    options: { status?: number; detail?: unknown; cause?: unknown } = {}
  ) {
    super(message, options.cause === undefined ? undefined : { cause: options.cause })
    this.name = 'RoboSystemsApiError'
    this.status = options.status
    this.detail = options.detail
  }
}

/** The parts of a failed generated-client call. */
export interface RestFailure {
  status: number | undefined
  detail: unknown
  /** The failure as readable text: the server's detail, or the error's message. */
  text: string
  cause: unknown
}

/**
 * Read a generated-client response for failure. The generated client returns
 * both API refusals (the parsed body) and thrown errors (network, abort) in
 * `error` rather than throwing them.
 */
export function restFailure(
  response: { error?: unknown; response?: Response } | undefined
): RestFailure | null {
  if (!response || response.error === undefined) return null
  const error = response.error
  const status = response.response?.status
  const detail =
    error instanceof Error
      ? error.message
      : error && typeof error === 'object' && 'detail' in error
        ? (error as { detail: unknown }).detail
        : error
  return { status, detail, text: describeEnvelopeError(error), cause: error }
}

/** Throw a {@link RoboSystemsApiError} when a generated-client call failed. */
export function throwIfRestFailed(
  label: string,
  response: { error?: unknown; response?: Response } | undefined
): void {
  const failure = restFailure(response)
  if (failure) {
    const status = failure.status ? `${failure.status} ` : ''
    throw new RoboSystemsApiError(`${label} failed: ${status}${failure.text}`, failure)
  }
}

/**
 * Text for the `error` slot of a generated-client response: a thrown `Error`,
 * an API body with `detail`, or whatever else came back.
 */
export function describeEnvelopeError(err: unknown): string {
  if (err instanceof Error) return err.message
  if (err && typeof err === 'object' && 'detail' in err) {
    return describeDetail((err as { detail: unknown }).detail)
  }
  if (err === undefined || err === null || err === '') return 'empty response'
  if (typeof err === 'object' && Object.keys(err).length === 0) return 'empty response'
  return typeof err === 'string' ? err : JSON.stringify(err)
}

/**
 * A FastAPI `detail`: a string, an object such as the 402 credit refusal
 * (`{code, message, ...}`), or a 422's list of validation errors.
 */
function describeDetail(detail: unknown): string {
  if (typeof detail === 'string') return detail
  if (Array.isArray(detail)) {
    return detail
      .map((d) => (d && typeof d === 'object' && 'msg' in d ? String(d.msg) : String(d)))
      .join('; ')
  }
  if (detail && typeof detail === 'object' && 'message' in detail) {
    return String((detail as { message: unknown }).message)
  }
  return JSON.stringify(detail)
}
