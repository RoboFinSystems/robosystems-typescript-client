import { act, renderHook, waitFor } from '@testing-library/react'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import * as sdk from '../sdk/sdk.gen'
import { installStreamFetch, tick } from '../test/sseStream'
import { getSDKClientConfig } from './config'
import {
  useMultipleOperations,
  useOperation,
  useQuery,
  useSDKClients,
  useStreamingQuery,
} from './hooks'
import { QueryClient } from './QueryClient'
import { RoboSystemsApiError } from './rest'

// Mock the SDK client
vi.mock('../sdk/client.gen', () => ({
  client: {
    getConfig: vi.fn(() => ({
      baseUrl: 'http://mock-sdk.com',
      headers: {},
    })),
  },
}))

// The rotating credential the hooks must hand to every client they build.
const { mockTokenProvider } = vi.hoisted(() => ({
  mockTokenProvider: () => 'hook-jwt',
}))

// Mock the config module
vi.mock('./config', () => ({
  getSDKClientConfig: vi.fn(() => ({
    baseUrl: 'http://test-api.com',
    credentials: 'include',
    headers: {},
    token: 'test-token',
    tokenProvider: mockTokenProvider,
    maxRetries: 3,
    retryDelay: 1000,
  })),
  extractTokenFromSDKClient: vi.fn(() => 'test-token'),
}))

// Mock the SDK gen functions to prevent real HTTP calls.
//
// `executeCypher` is implemented as a thin wrapper that delegates to
// `global.fetch`, so the existing `mockFetch.mockResolvedValue(...)` /
// `mockFetch.mockRejectedValue(...)` setup in each test continues to work.
//
// Why this isn't just `vi.fn()`: a bare mock returns `undefined`, and
// `QueryClient.executeQuery` then runs `'error' in response` against it,
// which throws `TypeError: Cannot use 'in' operator to search for 'error'
// in undefined`. That error gets swallowed by the hook's catch block, so
// every success-path test ends up with `data === null` and fails. Routing
// through fetch keeps a single source of truth (mockFetch) and mirrors the
// openapi-ts generated envelope shape `{ data, error, response }`.
vi.mock('../sdk/sdk.gen', () => ({
  executeCypher: vi.fn(async () => {
    try {
      const response = await (global.fetch as any)('http://mock-api/')
      const data = await response.json()
      return { data, error: undefined, response }
    } catch (err) {
      return { data: undefined, error: err as Error, response: undefined }
    }
  }),
  getOperationStatus: vi.fn(),
  cancelOperation: vi.fn(),
}))

// Create a mock response helper
function createMockResponse(data: any, options: { ok?: boolean; status?: number } = {}) {
  return {
    ok: options.ok ?? true,
    status: options.status ?? 200,
    statusText: 'OK',
    headers: new Headers({ 'content-type': 'application/json' }),
    json: async () => data,
    text: async () => JSON.stringify(data),
    blob: async () => new Blob([JSON.stringify(data)]),
    arrayBuffer: async () => new TextEncoder().encode(JSON.stringify(data)).buffer,
  }
}

describe('useQuery', () => {
  let mockFetch: any

  beforeEach(() => {
    vi.clearAllMocks()
    mockFetch = vi.fn()
    global.fetch = mockFetch
    globalThis.fetch = mockFetch
  })

  it('should initialize with default state', () => {
    const { result } = renderHook(() => useQuery('graph_1'))

    expect(result.current.loading).toBe(false)
    expect(result.current.error).toBeNull()
    expect(result.current.data).toBeNull()
    expect(result.current.queuePosition).toBeNull()
    expect(typeof result.current.execute).toBe('function')
    expect(typeof result.current.query).toBe('function')
  })

  it('should execute a query and return data', async () => {
    const mockResult = {
      data: [{ name: 'Alice' }],
      columns: ['name'],
      row_count: 1,
      execution_time_ms: 10,
    }

    mockFetch.mockResolvedValue(createMockResponse(mockResult))

    const { result } = renderHook(() => useQuery('graph_1'))

    await act(async () => {
      const queryResult = await result.current.execute('MATCH (n) RETURN n')
      expect(queryResult).not.toBeNull()
      expect(queryResult!.data).toEqual([{ name: 'Alice' }])
    })

    expect(result.current.loading).toBe(false)
    expect(result.current.error).toBeNull()
    expect(result.current.data).not.toBeNull()
  })

  it('should set loading state during execution', async () => {
    let resolvePromise: (value: any) => void
    const pending = new Promise((resolve) => {
      resolvePromise = resolve
    })

    mockFetch.mockReturnValue(pending)

    const { result } = renderHook(() => useQuery('graph_1'))

    // Start the query (don't await)
    act(() => {
      result.current.execute('MATCH (n) RETURN n')
    })

    // Should be loading while pending
    expect(result.current.loading).toBe(true)

    // Resolve
    await act(async () => {
      resolvePromise!(
        createMockResponse({
          data: [],
          columns: [],
          row_count: 0,
          execution_time_ms: 0,
        })
      )
    })

    expect(result.current.loading).toBe(false)
  })

  it('should set error state on failure', async () => {
    mockFetch.mockRejectedValue(new Error('Network error'))

    const { result } = renderHook(() => useQuery('graph_1'))

    await act(async () => {
      const queryResult = await result.current.execute('BAD QUERY')
      expect(queryResult).toBeNull()
    })

    expect(result.current.error).not.toBeNull()
    expect(result.current.loading).toBe(false)
  })

  it('should provide a simple query method that returns data array', async () => {
    mockFetch.mockResolvedValue(
      createMockResponse({
        data: [{ id: 1 }, { id: 2 }],
        columns: ['id'],
        row_count: 2,
        execution_time_ms: 5,
      })
    )

    const { result } = renderHook(() => useQuery('graph_1'))

    let data: any[]
    await act(async () => {
      data = await result.current.query('MATCH (n) RETURN n')
    })

    expect(data!).toEqual([{ id: 1 }, { id: 2 }])
  })

  it('should return empty array from query on failure', async () => {
    mockFetch.mockRejectedValue(new Error('fail'))

    const { result } = renderHook(() => useQuery('graph_1'))

    let data: any[]
    await act(async () => {
      data = await result.current.query('BAD')
    })

    expect(data!).toEqual([])
  })

  it('should clear previous data on new execute', async () => {
    mockFetch.mockResolvedValueOnce(
      createMockResponse({
        data: [{ id: 1 }],
        columns: ['id'],
        row_count: 1,
        execution_time_ms: 5,
      })
    )

    const { result } = renderHook(() => useQuery('graph_1'))

    await act(async () => {
      await result.current.execute('FIRST QUERY')
    })

    expect(result.current.data).not.toBeNull()

    // Now the next query will also succeed
    mockFetch.mockResolvedValueOnce(
      createMockResponse({
        data: [{ id: 2 }],
        columns: ['id'],
        row_count: 1,
        execution_time_ms: 3,
      })
    )

    await act(async () => {
      await result.current.execute('SECOND QUERY')
    })

    expect(result.current.data!.data).toEqual([{ id: 2 }])
  })
})

describe('useStreamingQuery', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('should initialize with default state', () => {
    const { result } = renderHook(() => useStreamingQuery('graph_1'))

    expect(result.current.isStreaming).toBe(false)
    expect(result.current.error).toBeNull()
    expect(result.current.rowsReceived).toBe(0)
    expect(typeof result.current.stream).toBe('function')
    expect(typeof result.current.cancel).toBe('function')
  })

  it('ends quietly when cancelled mid-stream', async () => {
    let stop!: (error: Error) => void
    const stopped = new Promise<never>((_resolve, reject) => {
      stop = reject
    })
    stopped.catch(() => {})
    const streamSpy = vi
      .spyOn(QueryClient.prototype, 'streamQuery')
      .mockImplementation(async function* () {
        yield { id: 1 }
        await stopped
      })
    const closeSpy = vi
      .spyOn(QueryClient.prototype, 'close')
      .mockImplementation(() => stop(new Error('Query stream closed before the query completed')))

    try {
      const { result } = renderHook(() => useStreamingQuery('graph_1'))
      const batches: unknown[] = []
      let failure: unknown
      const consuming = (async () => {
        try {
          for await (const batch of result.current.stream('MATCH (n) RETURN n', undefined, 1)) {
            batches.push(batch)
          }
        } catch (error) {
          failure = error
        }
      })()
      await waitFor(() => expect(batches).toHaveLength(1))

      act(() => {
        result.current.cancel()
      })
      await act(async () => {
        await consuming
      })

      expect(failure).toBeUndefined()
      expect(result.current.error).toBeNull()
      expect(result.current.isStreaming).toBe(false)
    } finally {
      streamSpy.mockRestore()
      closeSpy.mockRestore()
    }
  })

  it('should cancel and reset streaming state', () => {
    const { result } = renderHook(() => useStreamingQuery('graph_1'))

    act(() => {
      result.current.cancel()
    })

    expect(result.current.isStreaming).toBe(false)
  })
})

describe('useOperation', () => {
  let mockFetch: any

  beforeEach(() => {
    vi.clearAllMocks()
    mockFetch = vi.fn()
    global.fetch = mockFetch
    globalThis.fetch = mockFetch
  })

  it('should initialize with idle state', () => {
    const { result } = renderHook(() => useOperation())

    expect(result.current.status).toBe('idle')
    expect(result.current.progress).toBeNull()
    expect(result.current.error).toBeNull()
    expect(result.current.result).toBeNull()
    expect(typeof result.current.monitor).toBe('function')
    expect(typeof result.current.cancel).toBe('function')
  })

  it('should set running state when monitoring starts', async () => {
    // A stream that never opens: we just want to test the state transition
    const net = installStreamFetch(mockFetch)
    net.answerNext(() => new Promise(() => {}))

    const { result } = renderHook(() => useOperation())

    // Start monitoring (will hang since SSE never connects, but state should transition)
    act(() => {
      result.current.monitor('op_123', 1000) // short timeout
    })

    expect(result.current.status).toBe('running')
  })

  it('should handle cancel', async () => {
    // Mock the cancel endpoint
    mockFetch.mockResolvedValue(createMockResponse({ status: 'cancelled' }))

    const { result } = renderHook(() => useOperation())

    await act(async () => {
      await result.current.cancel('op_123')
    })

    expect(result.current.status).toBe('idle')
  })

  it('should not throw when cancel is called without a client', () => {
    const { result } = renderHook(() => useOperation())

    // Cancel should not throw even on first render
    expect(async () => {
      await result.current.cancel('op_123')
    }).not.toThrow()
  })
})

describe('useMultipleOperations', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('should initialize with default state', () => {
    const { result } = renderHook(() => useMultipleOperations())

    expect(result.current.results.size).toBe(0)
    expect(result.current.loading).toBe(false)
    expect(result.current.errors.size).toBe(0)
    expect(result.current.allCompleted).toBe(false)
    expect(result.current.hasErrors).toBe(false)
    expect(typeof result.current.monitorAll).toBe('function')
  })

  it('should report allCompleted false when no results', () => {
    const { result } = renderHook(() => useMultipleOperations())

    expect(result.current.allCompleted).toBe(false)
  })

  it('should report hasErrors false initially', () => {
    const { result } = renderHook(() => useMultipleOperations())

    expect(result.current.hasErrors).toBe(false)
  })
})

describe('useSDKClients', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('should eventually provide initialized clients', async () => {
    const { result } = renderHook(() => useSDKClients())

    await waitFor(() => {
      expect(result.current.query).not.toBeNull()
      expect(result.current.operations).not.toBeNull()
    })

    expect(typeof result.current.query!.executeQuery).toBe('function')
    expect(typeof result.current.operations!.monitorOperation).toBe('function')
  })

  it('hands the global tokenProvider to both clients', async () => {
    const { result } = renderHook(() => useSDKClients())

    await waitFor(() => {
      expect(result.current.query).not.toBeNull()
    })

    // Both clients open SSE streams, and each connect sends the current
    // credential — a token captured at hook init would be dead after the
    // first session refresh.
    expect((result.current.query as any).config.tokenProvider).toBe(mockTokenProvider)
    expect((result.current.operations as any).config.tokenProvider).toBe(mockTokenProvider)
  })

  it('should start with null clients', () => {
    // Before the useEffect fires, clients are null
    const { result } = renderHook(() => useSDKClients())

    // The hook returns an object - it may or may not have initialized by now
    expect(result.current).toBeDefined()
    expect(typeof result.current).toBe('object')
  })
})

describe('useQuery refused queries', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('sets a RoboSystemsApiError carrying the status and server detail', async () => {
    vi.mocked(sdk.executeCypher).mockResolvedValueOnce({
      data: undefined,
      error: { detail: 'Invalid API key or access denied to graph' },
      response: { status: 403 },
    } as any)
    const { result } = renderHook(() => useQuery('kg_other'))

    await act(async () => {
      await result.current.execute('MATCH (n) RETURN n')
    })

    expect(result.current.error).toBeInstanceOf(RoboSystemsApiError)
    expect((result.current.error as RoboSystemsApiError).status).toBe(403)
    expect(result.current.error?.message).toBe(
      'Query failed: 403 Invalid API key or access denied to graph'
    )
  })
})

describe('useOperation cancel', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('surfaces a refused cancel and does not re-subscribe', async () => {
    const net = installStreamFetch(vi.fn())
    vi.mocked(sdk.cancelOperation).mockResolvedValueOnce({
      data: undefined,
      error: { detail: 'Operation not found' },
      response: { status: 404 },
    } as any)
    const { result } = renderHook(() => useOperation('op_1'))
    await net.opened(1)

    await act(async () => {
      await result.current.cancel('op_1')
    })
    await act(() => tick(20))

    expect(net.streams).toHaveLength(1)
    expect(result.current.status).toBe('error')
    expect(result.current.error).toBeInstanceOf(RoboSystemsApiError)
    expect((result.current.error as RoboSystemsApiError).status).toBe(404)
  })

  it('does not re-subscribe to an operation it cancelled', async () => {
    const net = installStreamFetch(vi.fn())
    vi.mocked(sdk.cancelOperation).mockResolvedValueOnce({
      data: { status: 'cancelled' },
      error: undefined,
      response: { status: 200 },
    } as any)
    const { result } = renderHook(() => useOperation('op_2'))
    await net.opened(1)

    await act(async () => {
      await result.current.cancel('op_2')
    })
    await act(() => tick(20))

    expect(net.streams).toHaveLength(1)
    expect(result.current.status).toBe('idle')
    expect(result.current.error).toBeNull()
  })
})

describe('operation hooks and the configured headers', () => {
  const headers = { 'X-Custom-Header': 'configured' }

  const sentHeader = async (monitor: () => Promise<unknown>) => {
    const net = installStreamFetch()
    await act(async () => {
      const pending = monitor()
      const stream = await net.opened()
      stream.send('operation_completed', { result: {} })
      await pending
    })
    return net.last().headers.get('X-Custom-Header')
  }

  beforeEach(() => {
    vi.mocked(getSDKClientConfig).mockReturnValueOnce({ baseUrl: 'http://test-api.com', headers })
  })

  it('useOperation sends them on the stream', async () => {
    const { result } = renderHook(() => useOperation())

    expect(await sentHeader(() => result.current.monitor('op_1'))).toBe('configured')
  })

  it('useMultipleOperations sends them on the stream', async () => {
    const { result } = renderHook(() => useMultipleOperations())

    expect(await sentHeader(() => result.current.monitorAll(['op_1']))).toBe('configured')
  })
})
