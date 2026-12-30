'use client'

/**
 * React hooks for SDK clients
 * Provides easy-to-use hooks for Next.js/React applications
 */

import { useCallback, useEffect, useRef, useState } from 'react'
import { client } from '../sdk/client.gen'
import { extractTokenFromSDKClient, getSDKClientConfig } from './config'
import type { OperationProgress, OperationResult } from './OperationClient'
import { OperationClient } from './OperationClient'
import type { QueryOptions, QueryResult } from './QueryClient'
import { QueryClient } from './QueryClient'

/**
 * Hook for executing Cypher queries with loading states and error handling
 *
 * @example
 * ```tsx
 * const { execute, loading, error, data } = useQuery('graph_123')
 *
 * const handleSearch = async () => {
 *   const result = await execute('MATCH (e:Entity) RETURN e.name LIMIT 10')
 *   console.log(result.data)
 * }
 * ```
 */
export function useQuery(graphId: string) {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<Error | null>(null)
  const [data, setData] = useState<QueryResult | null>(null)
  const [queuePosition, setQueuePosition] = useState<number | null>(null)
  const clientRef = useRef<QueryClient>(null)

  // Initialize client
  useEffect(() => {
    const sdkConfig = getSDKClientConfig()
    const clientConfig = client.getConfig()

    // Extract JWT token (uses centralized logic)
    const token = extractTokenFromSDKClient()

    clientRef.current = new QueryClient({
      baseUrl: sdkConfig.baseUrl || clientConfig.baseUrl || 'http://localhost:8000',
      credentials: sdkConfig.credentials,
      headers: sdkConfig.headers,
      token,
      tokenProvider: sdkConfig.tokenProvider,
    })

    return () => {
      clientRef.current?.close()
    }
  }, [])

  const execute = useCallback(
    async (
      query: string,
      parameters?: Record<string, any>,
      options?: QueryOptions
    ): Promise<QueryResult | null> => {
      if (!clientRef.current) return null

      setLoading(true)
      setError(null)
      setData(null)
      setQueuePosition(null)

      try {
        const result = (await clientRef.current.executeQuery(
          graphId,
          { query, parameters },
          {
            ...options,
            onQueueUpdate: (position) => {
              setQueuePosition(position)
            },
            onProgress: () => {
              setQueuePosition(null) // Clear queue position when executing
            },
          }
        )) as QueryResult

        setData(result)
        return result
      } catch (err) {
        const error = err as Error
        setError(error)
        return null
      } finally {
        setLoading(false)
        setQueuePosition(null)
      }
    },
    [graphId]
  )

  // Simple query method that returns just the data
  const query = useCallback(
    async (cypher: string, parameters?: Record<string, any>) => {
      const result = await execute(cypher, parameters)
      return result?.data || []
    },
    [execute]
  )

  return {
    execute,
    query,
    loading,
    error,
    data,
    queuePosition,
  }
}

/**
 * Hook for streaming large query results
 *
 * @example
 * ```tsx
 * const { stream, isStreaming, error, cancel } = useStreamingQuery('graph_123')
 *
 * const handleStream = async () => {
 *   const iterator = stream('MATCH (n) RETURN n')
 *   for await (const batch of iterator) {
 *     console.log('Received batch:', batch)
 *   }
 * }
 * ```
 */
export function useStreamingQuery(graphId: string) {
  const [isStreaming, setIsStreaming] = useState(false)
  const [error, setError] = useState<Error | null>(null)
  const [rowsReceived, setRowsReceived] = useState(0)
  const clientRef = useRef<QueryClient>(null)
  const cancelledRef = useRef(false)

  useEffect(() => {
    const sdkConfig = getSDKClientConfig()
    const clientConfig = client.getConfig()
    clientRef.current = new QueryClient({
      baseUrl: sdkConfig.baseUrl || clientConfig.baseUrl || 'http://localhost:8000',
      credentials: sdkConfig.credentials,
      headers: sdkConfig.headers,
      token: sdkConfig.token,
      tokenProvider: sdkConfig.tokenProvider,
    })

    return () => {
      clientRef.current?.close()
    }
  }, [])

  const stream = useCallback(
    async function* (
      query: string,
      parameters?: Record<string, any>,
      chunkSize: number = 100
    ): AsyncIterableIterator<any[]> {
      if (!clientRef.current) return

      cancelledRef.current = false
      setIsStreaming(true)
      setError(null)
      setRowsReceived(0)

      try {
        const iterator = clientRef.current.streamQuery(graphId, query, parameters, chunkSize)

        let buffer: any[] = []
        let count = 0

        for await (const row of iterator) {
          buffer.push(row)
          count++

          if (buffer.length >= chunkSize) {
            setRowsReceived(count)
            yield buffer
            buffer = []
          }
        }

        // Yield any remaining items
        if (buffer.length > 0) {
          setRowsReceived(count)
          yield buffer
        }
      } catch (err) {
        // A stream the caller cancelled ends without an error.
        if (cancelledRef.current) return
        setError(err as Error)
        throw err
      } finally {
        setIsStreaming(false)
      }
    },
    [graphId]
  )

  const cancel = useCallback(() => {
    cancelledRef.current = true
    clientRef.current?.close()
    setIsStreaming(false)
  }, [])

  return {
    stream,
    isStreaming,
    error,
    rowsReceived,
    cancel,
  }
}

/**
 * Hook for monitoring long-running operations
 *
 * @example
 * ```tsx
 * const { monitor, status, progress, error, result } = useOperation()
 *
 * const handleBackup = async () => {
 *   const { data } = await createBackup({ path: { graph_id: graphId }, body: { ... } })
 *   const result = await monitor(data!.operationId)
 *   console.log('Backup completed:', result)
 * }
 * ```
 */
export function useOperation<T = any>(operationId?: string) {
  const [status, setStatus] = useState<'idle' | 'running' | 'completed' | 'error'>('idle')
  const [progress, setProgress] = useState<OperationProgress | null>(null)
  const [error, setError] = useState<Error | null>(null)
  const [result, setResult] = useState<OperationResult<T> | null>(null)
  const clientRef = useRef<OperationClient>(null)
  // Operations a cancel was sent for: the auto-monitor leaves them alone,
  // whether the cancel was accepted or refused.
  const cancelledRef = useRef(new Set<string>())

  useEffect(() => {
    const sdkConfig = getSDKClientConfig()
    const clientConfig = client.getConfig()

    // Extract JWT token (uses centralized logic)
    const token = extractTokenFromSDKClient()

    clientRef.current = new OperationClient({
      baseUrl: sdkConfig.baseUrl || clientConfig.baseUrl || 'http://localhost:8000',
      credentials: sdkConfig.credentials,
      headers: sdkConfig.headers,
      token,
      tokenProvider: sdkConfig.tokenProvider,
      maxRetries: sdkConfig.maxRetries,
      retryDelay: sdkConfig.retryDelay,
    })

    return () => {
      clientRef.current?.closeAll()
    }
  }, [])

  const monitor = useCallback(
    async (id: string, timeout?: number): Promise<OperationResult<T> | null> => {
      if (!clientRef.current) return null

      setStatus('running')
      setError(null)
      setResult(null)
      setProgress(null)

      try {
        const opResult = await clientRef.current.monitorOperation<T>(id, {
          onProgress: (p) => {
            setProgress(p)
          },
          onQueueUpdate: (position, estimatedWait) => {
            setProgress({
              message: `Queue position: ${position}`,
              progressPercent: 0,
              details: { position, estimatedWait },
            })
          },
          timeout,
        })

        setResult(opResult)
        setStatus(opResult.success ? 'completed' : 'error')

        if (!opResult.success && opResult.error) {
          setError(new Error(opResult.error))
        }

        return opResult
      } catch (err) {
        const error = err as Error
        setError(error)
        setStatus('error')
        return null
      }
    },
    []
  )

  const cancel = useCallback(async (id: string) => {
    if (!clientRef.current) return

    cancelledRef.current.add(id)
    try {
      await clientRef.current.cancelOperation(id)
      setStatus('idle')
      setError(null)
    } catch (err) {
      setStatus('error')
      setError(err as Error)
    }
  }, [])

  // Auto-monitor if operationId is provided
  useEffect(() => {
    if (operationId && status === 'idle' && !cancelledRef.current.has(operationId)) {
      monitor(operationId)
    }
  }, [operationId, monitor, status])

  return {
    monitor,
    cancel,
    status,
    progress,
    error,
    result,
  }
}

/**
 * Hook for monitoring multiple operations concurrently
 *
 * @example
 * ```tsx
 * const { monitorAll, results, allCompleted, hasErrors } = useMultipleOperations()
 *
 * const handleMultiple = async () => {
 *   const responses = await Promise.all([
 *     createBackup({ path: { graph_id: graphA }, body: { ... } }),
 *     materialize({ path: { graph_id: graphB }, body: {} }),
 *   ])
 *
 *   const results = await monitorAll(responses.map(({ data }) => data!.operationId))
 * }
 * ```
 */
export function useMultipleOperations<T = any>() {
  const [results, setResults] = useState<Map<string, OperationResult<T>>>(new Map())
  const [loading, setLoading] = useState(false)
  const [errors, setErrors] = useState<Map<string, Error>>(new Map())
  const clientRef = useRef<OperationClient>(null)

  useEffect(() => {
    const sdkConfig = getSDKClientConfig()
    const clientConfig = client.getConfig()

    // Extract JWT token (uses centralized logic)
    const token = extractTokenFromSDKClient()

    clientRef.current = new OperationClient({
      baseUrl: sdkConfig.baseUrl || clientConfig.baseUrl || 'http://localhost:8000',
      credentials: sdkConfig.credentials,
      headers: sdkConfig.headers,
      token,
      tokenProvider: sdkConfig.tokenProvider,
      maxRetries: sdkConfig.maxRetries,
      retryDelay: sdkConfig.retryDelay,
    })

    return () => {
      clientRef.current?.closeAll()
    }
  }, [])

  const monitorAll = useCallback(
    async (operationIds: string[]): Promise<Map<string, OperationResult<T>>> => {
      if (!clientRef.current) return new Map()

      setLoading(true)
      setResults(new Map())
      setErrors(new Map())

      try {
        const allResults = await clientRef.current.monitorMultiple<T>(operationIds)
        setResults(allResults)

        // Extract any errors
        const newErrors = new Map<string, Error>()
        allResults.forEach((result, id) => {
          if (!result.success && result.error) {
            newErrors.set(id, new Error(result.error))
          }
        })
        setErrors(newErrors)

        return allResults
      } finally {
        setLoading(false)
      }
    },
    []
  )

  const allCompleted =
    results.size > 0 && Array.from(results.values()).every((r) => r.success || r.error)

  const hasErrors = errors.size > 0

  return {
    monitorAll,
    results,
    errors,
    loading,
    allCompleted,
    hasErrors,
  }
}

/**
 * Hook that provides access to all SDK extension clients
 * Useful when you need direct access to the underlying clients
 *
 * @example
 * ```tsx
 * const clients = useSDKClients()
 *
 * // Direct access to clients
 * const result = await clients.query.query('graph_123', 'MATCH (n) RETURN n')
 * ```
 */
export function useSDKClients() {
  const [clients, setClients] = useState<{
    query: QueryClient | null
    operations: OperationClient | null
  }>({
    query: null,
    operations: null,
  })

  useEffect(() => {
    const sdkConfig = getSDKClientConfig()
    const clientConfig = client.getConfig()

    // Extract JWT token (uses centralized logic)
    const token = extractTokenFromSDKClient()

    const baseConfig = {
      baseUrl: sdkConfig.baseUrl || clientConfig.baseUrl || 'http://localhost:8000',
      credentials: sdkConfig.credentials,
      headers: sdkConfig.headers,
      token,
      tokenProvider: sdkConfig.tokenProvider,
    }

    const queryClient = new QueryClient(baseConfig)
    const operationsClient = new OperationClient(baseConfig)

    setClients({
      query: queryClient,
      operations: operationsClient,
    })

    return () => {
      queryClient.close()
      operationsClient.closeAll()
    }
  }, [])

  return clients
}
