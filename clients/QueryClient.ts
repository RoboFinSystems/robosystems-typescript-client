'use client'

/**
 * Enhanced Query Client with SSE support
 * Provides intelligent query execution with automatic strategy selection
 */

import { executeCypher } from '../sdk/sdk.gen'
import type { ExecuteCypherData } from '../sdk/types.gen'
import type { TokenProvider } from './graphql/client'
import { DEFAULT_GRAPHQL_TIMEOUT_MS } from './graphql/client'
import { restCallOptions } from './rest'
import { EventType, SSEClient } from './SSEClient'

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

export class QueryClient {
  private sseClient?: SSEClient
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
      ...(await restCallOptions(this.config)),
      ...cypherData(graphId, request, options),
    })
    throwIfFailed(response)
    return this.readResult(response.data, graphId, options)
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
   * bounded by `timeout`, rather than the whole download by one deadline, so
   * a slow reader does not count against it. `close()` ends the stream.
   */
  private async *streamChunks(
    graphId: string,
    request: QueryRequest,
    options: QueryOptions
  ): AsyncGenerator<StreamChunk> {
    const controller = new AbortController()
    this.streams.add(controller)
    const timeout = this.config.timeout ?? DEFAULT_GRAPHQL_TIMEOUT_MS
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
      if (contentType.includes('application/x-ndjson')) {
        yield* readNDJSON(raw, bounded)
      } else if (contentType.includes('application/json')) {
        const result = await this.readResult(await bounded(raw.json()), graphId, options)
        yield {
          rows: result.data,
          columns: result.columns,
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
    return new Promise((resolve, reject) => {
      const sseClient = new SSEClient(this.config)
      this.sseClient = sseClient

      sseClient
        .connect(operationId)
        .then(() => {
          let result: QueryResult | null = null

          // Listen for queue updates
          sseClient.on(EventType.QUEUE_UPDATE, (data) => {
            options.onQueueUpdate?.(data.position, data.estimated_wait_seconds)
          })

          // Listen for progress
          sseClient.on(EventType.OPERATION_PROGRESS, (data) => {
            options.onProgress?.(data.message)
          })

          sseClient.on(EventType.OPERATION_COMPLETED, (data) => {
            const queryResult = data.result || data
            result = {
              data: queryResult.data || [],
              columns: queryResult.columns || [],
              row_count: queryResult.row_count || 0,
              execution_time_ms: queryResult.execution_time_ms || 0,
              graph_id: queryResult.graph_id,
              timestamp: queryResult.timestamp || new Date().toISOString(),
            }
            resolve(result)
            sseClient.close()
          })

          sseClient.on(EventType.OPERATION_ERROR, (error) => {
            reject(new Error(error.message || error.error))
            sseClient.close()
          })

          sseClient.on(EventType.OPERATION_CANCELLED, () => {
            reject(new Error('Query cancelled'))
            sseClient.close()
          })

          sseClient.on('error', (error) => {
            reject(new Error(error?.error || 'Query stream error'))
          })

          // A close before a terminal event (retries exhausted, a reconnect
          // that failed before opening, close()) would otherwise leave this
          // pending. Settle first in the handlers above: they close too.
          sseClient.on('closed', () => {
            reject(new Error('Query stream closed before the query completed'))
          })
        })
        .catch(reject)
    })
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
   * completed; `close()` ends it.
   */
  async *streamQuery(
    graphId: string,
    cypher: string,
    parameters?: Record<string, any>,
    chunkSize: number = 1000
  ): AsyncIterableIterator<any> {
    for await (const chunk of this.streamChunks(
      graphId,
      { query: cypher, parameters },
      { mode: 'stream', chunkSize }
    )) {
      yield* chunk.rows
    }
  }

  /** Close the queued-query stream and every NDJSON stream in flight. */
  close(): void {
    if (this.sseClient) {
      this.sseClient.close()
      this.sseClient = undefined
    }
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
  complete: boolean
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
function throwIfFailed(response: { error?: unknown }): void {
  if ('error' in response && response.error) {
    const error = response.error as Error
    throw error instanceof Error ? error : new Error(String(error))
  }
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

  for await (const chunk of chunks) {
    if (columns === null && chunk.columns) {
      columns = chunk.columns
    }
    data.push(...chunk.rows)
    // Track execution time (use max from all chunks)
    if (chunk.executionTimeMs) {
      executionTimeMs = Math.max(executionTimeMs, chunk.executionTimeMs)
    }
  }

  return {
    data,
    columns: columns || [],
    row_count: data.length,
    execution_time_ms: executionTimeMs,
    graph_id: graphId,
    timestamp: new Date().toISOString(),
  }
}
