'use client'

/**
 * Enhanced Query Client with SSE support
 * Provides intelligent query execution with automatic strategy selection
 */

import { executeCypher } from '../sdk/sdk.gen'
import type { ExecuteCypherData } from '../sdk/types.gen'
import type { TokenProvider } from './graphql/client'
import { DEFAULT_GRAPHQL_TIMEOUT_MS } from './graphql/client'
import { followOperationStatus, OperationOutcomeUnknownError } from './operationStatus'
import { restCallOptions, throwIfRestFailed } from './rest'
import { EventType, SSEClient } from './SSEClient'

export { RoboSystemsApiError } from './rest'

export interface QueryRequest {
  query: string
  parameters?: Record<string, any>
  /** Server-side query timeout in whole seconds (the API accepts 1-300). */
  timeout?: number
}

export interface QueryOptions {
  mode?: 'auto' | 'sync' | 'async' | 'stream'
  /** Rows per streamed chunk (the API accepts 10-10000). */
  chunkSize?: number
  testMode?: boolean
  maxWait?: number
  onQueueUpdate?: (position: number, estimatedWait: number) => void
  onProgress?: (message: string) => void
}

export interface QueryResult {
  data: any[]
  columns: string[]
  row_count: number
  /**
   * True when the API stopped at its row cap (10,000 for a result that is not
   * streamed), so `data` is not the whole result: a count or sum over it is
   * short. Use `streamQuery` or a `LIMIT` with paging for the rest. Undefined
   * when the API did not say.
   */
  truncated?: boolean
  execution_time_ms: number
  graph_id?: string
  timestamp?: string
}

export interface QueuedQueryResponse {
  status: 'queued'
  operation_id: string
  queue_position: number
  estimated_wait_seconds: number
  message: string
}

// Added to a server-side time limit so its answer arrives before the call gives up.
const READ_TIMEOUT_MARGIN_MS = 10_000

export class QueryClient {
  /** The waits in flight, NDJSON streams and queued queries; `close()` aborts each. */
  private streams = new Set<AbortController>()
  private config: {
    baseUrl: string
    credentials?: 'include' | 'same-origin' | 'omit'
    headers?: Record<string, string>
    token?: string // JWT token for authentication
    tokenProvider?: TokenProvider // consulted on every SSE connect; wins over `token`
    timeout?: number // REST request timeout in milliseconds (default 60s)
  }

  constructor(config: {
    baseUrl: string
    credentials?: 'include' | 'same-origin' | 'omit'
    headers?: Record<string, string>
    token?: string // JWT token for authentication
    tokenProvider?: TokenProvider // consulted on every SSE connect; wins over `token`
    timeout?: number // REST request timeout in milliseconds (default 60s)
  }) {
    this.config = config
  }

  async executeQuery(
    graphId: string,
    request: QueryRequest,
    options: QueryOptions = {}
  ): Promise<QueryResult | AsyncIterableIterator<any>> {
    if (options.mode === 'stream') {
      return collectChunks(this.streamChunks(graphId, request, options), graphId)
    }

    const response = await executeCypher({
      ...(await restCallOptions({ ...this.config, timeout: this.callTimeout(request) })),
      ...cypherData(graphId, request, options),
    })
    throwIfFailed(response)
    return this.readResult(response.data, graphId, options)
  }

  /**
   * How long to wait on the server, in milliseconds: the client's own
   * `timeout`, or longer when the request asks the server for more time.
   */
  private callTimeout(request: QueryRequest): number {
    const own = this.config.timeout ?? DEFAULT_GRAPHQL_TIMEOUT_MS
    if (request.timeout == null) return own
    return Math.max(own, request.timeout * 1000 + READ_TIMEOUT_MARGIN_MS)
  }

  /** A JSON answer: the rows themselves, or a queued query to wait for. */
  private async readResult(
    responseData: any,
    graphId: string,
    options: QueryOptions
  ): Promise<QueryResult> {
    // Check if this is an immediate response
    if (responseData?.data !== undefined && responseData?.columns) {
      return {
        data: responseData.data,
        columns: responseData.columns,
        row_count: responseData.row_count || responseData.data.length,
        ...truncation(responseData),
        execution_time_ms: responseData.execution_time_ms || 0,
        graph_id: graphId,
        timestamp: responseData.timestamp || new Date().toISOString(),
      }
    }

    // Check if this is a queued response
    if (responseData?.status === 'queued' && responseData?.operation_id) {
      const queuedResponse = responseData as QueuedQueryResponse

      // Notify about queue status
      options.onQueueUpdate?.(queuedResponse.queue_position, queuedResponse.estimated_wait_seconds)

      // If user doesn't want to wait, throw with queue info
      if (options.maxWait === 0) {
        throw new QueuedQueryError(queuedResponse)
      }

      // Use SSE to monitor the operation
      return this.waitForQueryCompletion(queuedResponse.operation_id, options)
    }

    // Unexpected response format
    throw new Error('Unexpected response format from query endpoint')
  }

  /**
   * A stream-mode query's chunks as they arrive. Each wait on the server is
   * bounded by the call's timeout, rather than the whole download by one deadline, so
   * a slow reader does not count against it. `close()` ends the stream.
   */
  private async *streamChunks(
    graphId: string,
    request: QueryRequest,
    options: QueryOptions
  ): AsyncGenerator<StreamChunk> {
    const controller = new AbortController()
    this.streams.add(controller)
    const timeout = this.callTimeout(request)
    const bounded: Bounded = async (work) => {
      const timer = setTimeout(
        () => controller.abort(new Error(`Query stream timed out after ${timeout}ms`)),
        timeout
      )
      try {
        return await work
      } finally {
        clearTimeout(timer)
      }
    }

    try {
      const call = await restCallOptions(this.config, {
        signal: controller.signal,
        deadline: false,
      })
      const response = await bounded(
        executeCypher({ ...call, ...cypherData(graphId, request, { ...options, mode: 'stream' }) })
      )
      throwIfFailed(response)

      const raw = response.response
      const contentType = raw?.headers.get('content-type') || ''
      if (raw && contentType.includes('application/x-ndjson')) {
        yield* readNDJSON(raw, bounded)
      } else if (raw && contentType.includes('application/json')) {
        const result = await this.readResult(await bounded(raw.json()), graphId, options)
        yield {
          rows: result.data,
          columns: result.columns,
          truncated: result.truncated,
          executionTimeMs: result.execution_time_ms,
          complete: true,
        }
      } else {
        throw new Error('Unexpected response format from query endpoint')
      }
    } catch (error) {
      if (controller.signal.aborted && controller.signal.reason instanceof Error) {
        throw new Error(controller.signal.reason.message, { cause: error })
      }
      throw error
    } finally {
      this.streams.delete(controller)
      // Releases the connection when the consumer stopped reading early.
      controller.abort()
    }
  }

  /** Aggregate an NDJSON response into one result. */
  private async parseNDJSONResponse(response: Response, graphId: string): Promise<QueryResult> {
    return collectChunks(
      readNDJSON(response, (work) => work),
      graphId
    )
  }

  private async waitForQueryCompletion(
    operationId: string,
    options: QueryOptions
  ): Promise<QueryResult> {
    const controller = new AbortController()
    this.streams.add(controller)
    try {
      return await this.followQuery(operationId, options, controller.signal)
    } finally {
      this.streams.delete(controller)
    }
  }

  private async followQuery(
    operationId: string,
    options: QueryOptions,
    signal: AbortSignal
  ): Promise<QueryResult> {
    const sseClient = new SSEClient(this.config)

    return new Promise((resolve, reject) => {
      let settled = false

      const finish = () => {
        settled = true
        sseClient.close()
      }

      // close() ends the wait at once, wherever it has got to.
      signal.addEventListener(
        'abort',
        () => {
          reject(signal.reason)
          finish()
        },
        { once: true }
      )

      // A stream that could not open or ended early says nothing about the
      // query, which runs on: `/status` has its outcome and its rows.
      const followByPolling = (streamError: unknown) => {
        if (settled) return
        finish()
        this.pollForResult(operationId, streamError, signal).then(resolve, reject)
      }

      // Listen for queue updates
      sseClient.on(EventType.QUEUE_UPDATE, (data) => {
        options.onQueueUpdate?.(data.position, data.estimated_wait_seconds)
      })

      // Listen for progress
      sseClient.on(EventType.OPERATION_PROGRESS, (data) => {
        options.onProgress?.(data.message)
      })

      sseClient.on(EventType.OPERATION_COMPLETED, (data) => {
        resolve(queuedResult(data.result || data))
        finish()
      })

      sseClient.on(EventType.OPERATION_ERROR, (error) => {
        reject(new Error(error.message || error.error))
        finish()
      })

      sseClient.on(EventType.OPERATION_CANCELLED, () => {
        reject(new Error('Query cancelled'))
        finish()
      })

      // Registered once open: a connect that fails closes the client too, and
      // its own error says why. Reading starts a tick later, so none is missed.
      sseClient.connect(operationId).then(() => {
        sseClient.on('error', (error) => {
          followByPolling(new Error(error?.error || 'stream error'))
        })

        sseClient.on('closed', () => {
          followByPolling(new Error('the stream closed before the query completed'))
        })
      }, followByPolling)
    })
  }

  private async pollForResult(
    operationId: string,
    streamError: unknown,
    signal: AbortSignal
  ): Promise<QueryResult> {
    const status = await followOperationStatus(this.config, operationId, {
      label: 'Query',
      streamError,
      signal,
    })

    switch (status.status) {
      case 'completed':
        // No rows is a result; no `data` at all is a result that is gone.
        if (!Array.isArray(status.result?.data)) {
          throw new OperationOutcomeUnknownError(
            'Query completed, but its status carries no result; run it again'
          )
        }
        return queuedResult(status.result)
      case 'failed':
        throw new Error(status.error || status.message || 'Query failed')
      case 'cancelled':
        throw new Error('Query cancelled')
    }
  }

  // Convenience method for simple queries
  async query(
    graphId: string,
    cypher: string,
    parameters?: Record<string, any>
  ): Promise<QueryResult> {
    return this.executeQuery(
      graphId,
      { query: cypher, parameters },
      { mode: 'auto' }
    ) as Promise<QueryResult>
  }

  /**
   * Rows of a large result as the server streams them. Throws if the server
   * reports an error mid-stream or the stream ends before the query
   * completed; `close()` ends it. Rows have nowhere to carry `truncated`, so
   * a stream the API cut at its row cap ends with a `console.warn`.
   */
  async *streamQuery(
    graphId: string,
    cypher: string,
    parameters?: Record<string, any>,
    chunkSize: number = 1000
  ): AsyncIterableIterator<any> {
    let rows = 0
    let truncated = false
    for await (const chunk of this.streamChunks(
      graphId,
      { query: cypher, parameters },
      { mode: 'stream', chunkSize }
    )) {
      yield* chunk.rows
      rows += chunk.rows.length
      truncated = chunk.truncated ?? truncated
    }
    if (truncated) {
      console.warn(
        `Query result stopped at the server's row cap after ${rows} rows; more rows may exist`
      )
    }
  }

  /** End every queued query being waited on and every NDJSON stream in flight. */
  close(): void {
    const streams = [...this.streams]
    this.streams.clear()
    for (const stream of streams) {
      stream.abort(new Error('Query stream closed before the query completed'))
    }
  }
}

/**
 * Error thrown when query is queued and maxWait is 0
 */
export class QueuedQueryError extends Error {
  constructor(public queueInfo: QueuedQueryResponse) {
    super('Query was queued')
    this.name = 'QueuedQueryError'
  }
}

/** Awaits one wait on the server, ending the stream if it takes too long. */
type Bounded = <T>(work: Promise<T>) => Promise<T>

/** One NDJSON line of a stream-mode result. */
interface StreamChunk {
  rows: any[]
  columns?: string[]
  executionTimeMs?: number
  /** On the final line, when the API says whether it stopped at its row cap. */
  truncated?: boolean
  complete: boolean
}

/** The API's `truncated` flag, left out when it sent none: silence is not `false`. */
const truncation = (source: { truncated?: unknown }): Pick<QueryResult, 'truncated'> =>
  typeof source.truncated === 'boolean' ? { truncated: source.truncated } : {}

/** A queued query's result, from its stream or from `/status`. */
function queuedResult(result: Record<string, any>): QueryResult {
  return {
    data: result.data || [],
    columns: result.columns || [],
    row_count: result.row_count || result.data?.length || 0,
    ...truncation(result),
    execution_time_ms: result.execution_time_ms || 0,
    graph_id: result.graph_id,
    timestamp: result.timestamp || new Date().toISOString(),
  }
}

function cypherData(
  graphId: string,
  request: QueryRequest,
  options: QueryOptions
): ExecuteCypherData {
  return {
    url: '/v1/graphs/{graph_id}/query/cypher' as const,
    path: { graph_id: graphId },
    body: {
      query: request.query,
      parameters: request.parameters,
      timeout: request.timeout,
    },
    query: {
      mode: options.mode,
      chunk_size: options.chunkSize,
      test_mode: options.testMode,
    },
    // For streaming mode, don't parse response - get raw Response object
    ...(options.mode === 'stream' ? { parseAs: 'stream' as const } : {}),
  }
}

/** Network errors and API refusals, which the generated client returns rather than throws. */
function throwIfFailed(response: { error?: unknown; response?: Response }): void {
  throwIfRestFailed('Query', response)
}

/**
 * An NDJSON body, one parsed line at a time, as the bytes arrive. Throws on
 * the server's in-band `{"error": ...}` line, on a line that is not JSON, and
 * when the body ends without the final `{"complete": true}` line.
 */
async function* readNDJSON(response: Response, bounded: Bounded): AsyncGenerator<StreamChunk> {
  const reader = response.body?.getReader()
  if (!reader) {
    throw new Error('Response body is not readable')
  }

  const decoder = new TextDecoder()
  let buffer = ''
  let lineNumber = 0
  let complete = false

  try {
    for (;;) {
      let read: ReadableStreamReadResult<Uint8Array>
      try {
        read = await bounded(reader.read())
      } catch (error) {
        throw new Error(`NDJSON stream reading error: ${error}`, { cause: error })
      }
      if (read.done) break

      buffer += decoder.decode(read.value, { stream: true })
      const lines = buffer.split('\n')
      buffer = lines.pop() ?? ''
      for (const line of lines) {
        const chunk = parseNDJSONLine(line, ++lineNumber)
        if (!chunk) continue
        complete ||= chunk.complete
        yield chunk
      }
    }

    buffer += decoder.decode()
    const chunk = parseNDJSONLine(buffer, ++lineNumber)
    if (chunk) {
      complete ||= chunk.complete
      yield chunk
    }
  } finally {
    reader.cancel().catch(() => {})
  }

  if (!complete) {
    throw new Error('NDJSON stream ended before the query completed')
  }
}

function parseNDJSONLine(line: string, lineNumber: number): StreamChunk | null {
  if (!line.trim()) return null

  let chunk: any
  try {
    chunk = JSON.parse(line)
  } catch (error) {
    throw new Error(
      `NDJSON parsing failed for 1 line(s): line ${lineNumber}: ${error instanceof Error ? error.message : String(error)}`,
      { cause: error }
    )
  }

  if (chunk?.error) {
    throw new Error(`Query failed: ${String(chunk.error)}`)
  }
  return {
    rows: chunk?.rows ?? chunk?.data ?? [],
    columns: chunk?.columns,
    executionTimeMs: chunk?.execution_time_ms,
    ...truncation(chunk ?? {}),
    complete: chunk?.complete === true,
  }
}

async function collectChunks(
  chunks: AsyncIterable<StreamChunk>,
  graphId: string
): Promise<QueryResult> {
  const data: any[] = []
  let columns: string[] | null = null
  let executionTimeMs = 0
  let truncated: boolean | undefined

  for await (const chunk of chunks) {
    if (columns === null && chunk.columns) {
      columns = chunk.columns
    }
    data.push(...chunk.rows)
    truncated = chunk.truncated ?? truncated
    // Track execution time (use max from all chunks)
    if (chunk.executionTimeMs) {
      executionTimeMs = Math.max(executionTimeMs, chunk.executionTimeMs)
    }
  }

  return {
    data,
    columns: columns || [],
    row_count: data.length,
    ...truncation({ truncated }),
    execution_time_ms: executionTimeMs,
    graph_id: graphId,
    timestamp: new Date().toISOString(),
  }
}
