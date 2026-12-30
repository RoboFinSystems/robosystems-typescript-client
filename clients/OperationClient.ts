'use client'

/**
 * General Operations Client for monitoring async operations
 * Handles graph creation, backups, imports, and other long-running tasks
 */

import { cancelOperation as cancelOperationSDK, getOperationStatus } from '../sdk/sdk.gen'
import type { TokenProvider } from './graphql/client'
import { pathSegment } from './graphql/client'
import {
  followOperationStatus,
  OperationOutcomeUnknownError,
  type SettledStatus,
} from './operationStatus'
import { restCallOptions, throwIfRestFailed } from './rest'
import { EventType, SSEClient } from './SSEClient'

export { OperationOutcomeUnknownError } from './operationStatus'
export { RoboSystemsApiError } from './rest'

export interface OperationProgress {
  message: string
  progressPercent?: number
  details?: Record<string, any>
}

export interface OperationResult<T = any> {
  success: boolean
  result?: T
  error?: string
  metadata?: Record<string, any>
}

export interface OperationMonitorOptions {
  onProgress?: (progress: OperationProgress) => void
  onQueueUpdate?: (position: number, estimatedWait: number) => void
  timeout?: number
  /**
   * Interval between `/v1/operations/{id}/status` polls once the stream is
   * lost. Defaults to 2000 ms.
   */
  pollIntervalMs?: number
}

export class OperationClient {
  private sseClients: Map<string, SSEClient> = new Map()
  /** The waits in flight, by operation; a local cancel or closeAll aborts them. */
  private waits: Map<string, Set<AbortController>> = new Map()
  private cleanupTimeouts: Map<string, ReturnType<typeof setTimeout>> = new Map()
  private config: {
    baseUrl: string
    credentials?: 'include' | 'same-origin' | 'omit'
    headers?: Record<string, string>
    token?: string // JWT token for authentication
    tokenProvider?: TokenProvider // consulted on every SSE connect; wins over `token`
    maxRetries?: number
    retryDelay?: number
    timeout?: number // REST request timeout in milliseconds (default 60s)
  }
  private cleanupIntervalMs = 300000 // 5 minutes
  private cleanupInterval?: ReturnType<typeof setInterval>

  constructor(config: {
    baseUrl: string
    credentials?: 'include' | 'same-origin' | 'omit'
    headers?: Record<string, string>
    token?: string // JWT token for authentication
    tokenProvider?: TokenProvider // consulted on every SSE connect; wins over `token`
    maxRetries?: number
    retryDelay?: number
    timeout?: number // REST request timeout in milliseconds (default 60s)
  }) {
    this.config = config

    // Start periodic cleanup check every 5 minutes
    this.cleanupInterval = setInterval(() => {
      this.performPeriodicCleanup()
    }, this.cleanupIntervalMs)
  }

  /**
   * Wait for an operation and resolve with its outcome. A stream that cannot
   * open or is lost is not one: the operation runs on, so it is followed over
   * `/status` instead. `cancelOperation()` and `closeAll()` resolve the wait
   * at once with `success: false`. Rejects when `timeout` elapses, and with
   * `OperationOutcomeUnknownError` when `/status` cannot tell the outcome
   * either, or the operation is paused for input.
   */
  async monitorOperation<T = any>(
    operationId: string,
    options: OperationMonitorOptions = {}
  ): Promise<OperationResult<T>> {
    // An id the API could never serve is the caller's error, not a lost stream.
    pathSegment(operationId, 'operationId')

    const wait = new AbortController()
    const waits = this.waits.get(operationId) ?? new Set()
    this.waits.set(operationId, waits.add(wait))

    let timeoutHandle: ReturnType<typeof setTimeout> | undefined
    const timedOut = new Promise<never>((_, reject) => {
      if (!options.timeout) return
      timeoutHandle = setTimeout(() => {
        // Reject before aborting: the abort settles the wait too.
        reject(new Error(`Operation timeout after ${options.timeout}ms`))
        wait.abort()
      }, options.timeout)
    })

    try {
      return await Promise.race([timedOut, this.followOperation<T>(operationId, options, wait)])
    } finally {
      clearTimeout(timeoutHandle)
      waits.delete(wait)
      if (waits.size === 0 && this.waits.get(operationId) === waits) {
        this.waits.delete(operationId)
      }
    }
  }

  private followOperation<T>(
    operationId: string,
    options: OperationMonitorOptions,
    { signal }: AbortController
  ): Promise<OperationResult<T>> {
    const sseClient = new SSEClient(this.config)
    this.sseClients.set(operationId, sseClient)

    return new Promise((resolve, reject) => {
      let settled = false

      const settle = (result: OperationResult<T>) => {
        settled = true
        // Schedule cleanup after a short delay to ensure all data is received
        this.scheduleCleanup(operationId, 5000)
        resolve(result)
      }

      signal.addEventListener(
        'abort',
        () => {
          settled = true
          resolve({
            success: false,
            error: 'SSE stream closed before the operation finished',
          })
          sseClient.close()
          if (this.sseClients.get(operationId) === sseClient) this.cleanupClient(operationId)
        },
        { once: true }
      )

      // The stream could not open or was lost: `/status` gives the outcome.
      const followByPolling = (streamError: unknown) => {
        if (settled) return
        settled = true
        sseClient.close()
        if (this.sseClients.get(operationId) === sseClient) this.cleanupClient(operationId)
        followOperationStatus(this.config, operationId, {
          label: 'Operation',
          streamError,
          intervalMs: options.pollIntervalMs,
          signal,
        }).then((status) => resolve(toOperationResult<T>(status)), reject)
      }

      // Track queue updates
      if (options.onQueueUpdate) {
        sseClient.on(EventType.QUEUE_UPDATE, (data) => {
          options.onQueueUpdate!(
            data.position || data.queue_position,
            data.estimated_wait_seconds || 0
          )
        })
      }

      // Track progress
      if (options.onProgress) {
        sseClient.on(EventType.OPERATION_PROGRESS, (data) => {
          options.onProgress!({
            message: data.message || data.status || 'Processing...',
            progressPercent: data.progress_percent || data.progress,
            details: data,
          })
        })
      }

      // Handle completion
      sseClient.on(EventType.OPERATION_COMPLETED, (data) => {
        settle({
          success: true,
          result: data.result || data,
          metadata: data.metadata,
        })
      })

      // A failed operation resolves with its error rather than rejecting
      sseClient.on(EventType.OPERATION_ERROR, (error) => {
        settle({
          success: false,
          error: error.message || error.error || 'Operation failed',
          metadata: error.metadata,
        })
      })

      // Handle cancellation
      sseClient.on(EventType.OPERATION_CANCELLED, (data) => {
        settle({
          success: false,
          error: 'Operation cancelled',
          metadata: data,
        })
      })

      // Registered once open: a connect that fails closes the client too, and
      // its own error says why. Reading starts a tick later, so none is missed.
      sseClient.connect(operationId).then(() => {
        // Transport-level failures after the stream opened: reconnects that ran
        // out or were refused, the server's own stream error (connection cap,
        // a failed stream), a pause, the periodic cleanup. The SSE client drops
        // its listeners as it closes, so `closed` is the last chance to act;
        // after a terminal event all three are no-ops.
        sseClient.on('max_retries_exceeded', (err) => {
          followByPolling(
            new Error(
              (err && (err.message || err.error)) || 'connection lost, max retries exceeded'
            )
          )
        })
        sseClient.on('error', (err) => {
          followByPolling(new Error(err?.error || 'stream error'))
        })
        sseClient.on('closed', () => {
          followByPolling(new Error('the stream closed before the operation finished'))
        })
      }, followByPolling)
    })
  }

  /**
   * Monitor multiple operations concurrently
   */
  async monitorMultiple<T = any>(
    operationIds: string[],
    options: OperationMonitorOptions = {}
  ): Promise<Map<string, OperationResult<T>>> {
    const results = await Promise.all(
      operationIds.map(async (id) => {
        const result = await this.monitorOperation<T>(id, options).catch((error) => {
          // One operation whose outcome is unknown must not lose the others'.
          if (error instanceof OperationOutcomeUnknownError) {
            return { success: false, error: error.message }
          }
          throw error
        })
        return [id, result] as [string, OperationResult<T>]
      })
    )
    return new Map(results)
  }

  /**
   * Get the current status of an operation (point-in-time check). Throws
   * `RoboSystemsApiError` when the API refuses (an unknown or expired
   * operation is a 404) or cannot be reached.
   */
  async getStatus(operationId: string): Promise<any> {
    const response = await getOperationStatus({
      ...(await restCallOptions(this.config)),
      path: { operation_id: operationId },
    })
    throwIfRestFailed('Get operation status', response)
    return response.data
  }

  /**
   * Cancel a pending or running operation. Throws `RoboSystemsApiError` when
   * the API refuses or cannot be reached; the operation's stream is closed
   * either way.
   */
  async cancelOperation(operationId: string): Promise<void> {
    // First end any wait on it and close its SSE connection
    this.endWaits(operationId)
    this.cleanupClient(operationId)

    // Then cancel the operation
    const response = await cancelOperationSDK({
      ...(await restCallOptions(this.config)),
      path: { operation_id: operationId },
    })
    throwIfRestFailed('Cancel operation', response)
  }

  /**
   * Wait for an operation with a simple promise interface
   */
  async waitForOperation<T = any>(operationId: string, timeoutMs?: number): Promise<T> {
    const result = await this.monitorOperation<T>(operationId, {
      timeout: timeoutMs,
    })

    if (!result.success) {
      throw new Error(result.error || 'Operation failed')
    }

    return result.result as T
  }

  /**
   * Monitor operation with async iterator for progress updates
   */
  async *monitorWithProgress<T = any>(
    operationId: string
  ): AsyncIterableIterator<OperationProgress | OperationResult<T>> {
    const progressQueue: (OperationProgress | OperationResult<T>)[] = []
    let completed = false
    let finalResult: OperationResult<T> | null = null

    // Start monitoring in background
    const monitorPromise = this.monitorOperation<T>(operationId, {
      onProgress: (progress) => {
        progressQueue.push(progress)
      },
      onQueueUpdate: (position, estimatedWait) => {
        progressQueue.push({
          message: `Queue position: ${position}`,
          progressPercent: 0,
          details: { position, estimatedWait },
        })
      },
    })

    // Handle completion
    monitorPromise
      .then((result) => {
        finalResult = result
        completed = true
      })
      .catch((error) => {
        finalResult = {
          success: false,
          error: error.message,
        }
        completed = true
      })

    // Yield progress updates as they come
    while (!completed || progressQueue.length > 0) {
      if (progressQueue.length > 0) {
        yield progressQueue.shift()!
      } else if (!completed) {
        // Wait for more progress
        await new Promise((resolve) => setTimeout(resolve, 100))
      }
    }

    // Yield final result
    if (finalResult) {
      yield finalResult
    }
  }

  /** Settle the local waits on an operation; the operation itself goes on. */
  private endWaits(operationId: string): void {
    this.waits.get(operationId)?.forEach((wait) => wait.abort())
  }

  private cleanupClient(operationId: string): void {
    const client = this.sseClients.get(operationId)
    if (client) {
      client.close()
      this.sseClients.delete(operationId)
    }

    // Clear any cleanup timeout for this operation
    const timeout = this.cleanupTimeouts.get(operationId)
    if (timeout) {
      clearTimeout(timeout)
      this.cleanupTimeouts.delete(operationId)
    }
  }

  /**
   * Schedule automatic cleanup of SSE client after a delay
   */
  private scheduleCleanup(operationId: string, delayMs: number = 60000): void {
    // Clear any existing timeout
    const existingTimeout = this.cleanupTimeouts.get(operationId)
    if (existingTimeout) {
      clearTimeout(existingTimeout)
    }

    // Schedule new cleanup
    const timeout = setTimeout(() => {
      this.cleanupClient(operationId)
      this.cleanupTimeouts.delete(operationId)
    }, delayMs)

    this.cleanupTimeouts.set(operationId, timeout)
  }

  /**
   * Perform periodic cleanup of stale SSE connections
   */
  private performPeriodicCleanup(): void {
    // Check each SSE client for staleness
    this.sseClients.forEach((client, operationId) => {
      if (!client.isConnected()) {
        // Clean up disconnected clients immediately
        this.cleanupClient(operationId)
      }
    })
  }

  /**
   * Close all active SSE connections and clean up resources
   */
  closeAll(): void {
    // Clear periodic cleanup interval
    if (this.cleanupInterval) {
      clearInterval(this.cleanupInterval)
      this.cleanupInterval = undefined
    }

    // Clear all cleanup timeouts
    this.cleanupTimeouts.forEach((timeout) => {
      clearTimeout(timeout)
    })
    this.cleanupTimeouts.clear()

    // End every wait, whether on a stream or on `/status`
    for (const operationId of [...this.waits.keys()]) this.endWaits(operationId)

    // Close all SSE clients
    this.sseClients.forEach((client, operationId) => {
      this.cleanupClient(operationId)
    })
  }
}

/** A settled `/status` answer, in the shape the stream's terminal events give. */
function toOperationResult<T>(status: SettledStatus): OperationResult<T> {
  switch (status.status) {
    case 'completed':
      return { success: true, result: status.result || status }
    case 'failed':
      return { success: false, error: status.error || status.message || 'Operation failed' }
    case 'cancelled':
      return { success: false, error: 'Operation cancelled', metadata: status }
  }
}
