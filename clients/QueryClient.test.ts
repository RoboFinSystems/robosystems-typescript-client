import { beforeEach, describe, expect, it, vi } from 'vitest'
import { installStreamFetch, type StreamFetch } from '../test/sseStream'
import { QueryClient, QueuedQueryError, RoboSystemsApiError } from './QueryClient'

// Helper to create proper mock Response objects
function createMockResponse(data: any, options: { ok?: boolean; status?: number } = {}) {
  return {
    ok: options.ok ?? true,
    status: options.status ?? 200,
    statusText: options.status === 200 ? 'OK' : 'Error',
    headers: new Headers({ 'content-type': 'application/json' }),
    json: async () => data,
    text: async () => JSON.stringify(data),
    blob: async () => new Blob([JSON.stringify(data)]),
    arrayBuffer: async () => new TextEncoder().encode(JSON.stringify(data)).buffer,
  }
}

describe('QueryClient', () => {
  let queryClient: QueryClient
  let mockFetch: any

  beforeEach(() => {
    queryClient = new QueryClient({
      baseUrl: 'http://localhost:8000',
      headers: { 'X-API-Key': 'test-key' },
    })

    // Mock global fetch (also set globalThis for SDK client compatibility)
    mockFetch = vi.fn()
    global.fetch = mockFetch
    globalThis.fetch = mockFetch

    // Reset all mocks
    vi.clearAllMocks()
  })

  describe('executeQuery - immediate response', () => {
    it('should execute a sync query successfully', async () => {
      mockFetch.mockResolvedValueOnce(
        createMockResponse({
          data: [
            { name: 'Alice', age: 30 },
            { name: 'Bob', age: 25 },
          ],
          columns: ['name', 'age'],
          row_count: 2,
          execution_time_ms: 45,
          timestamp: '2025-01-01T00:00:00Z',
        })
      )

      const result = await queryClient.executeQuery('graph_123', {
        query: 'MATCH (n:Person) RETURN n.name, n.age',
      })

      // Should be a QueryResult, not an iterator
      expect(result).toHaveProperty('data')
      expect(result).toHaveProperty('columns')

      const queryResult = result as any
      expect(queryResult.data).toHaveLength(2)
      expect(queryResult.columns).toEqual(['name', 'age'])
      expect(queryResult.row_count).toBe(2)
      expect(queryResult.execution_time_ms).toBe(45)
      expect(queryResult.graph_id).toBe('graph_123')
    })

    it.each([true, false])('carries truncated: %s from the response', async (truncated) => {
      mockFetch.mockResolvedValueOnce(
        createMockResponse({ data: [{ n: 1 }], columns: ['n'], row_count: 1, truncated })
      )

      const result = await queryClient.query('graph_123', 'MATCH (n) RETURN n')

      expect(result).toHaveProperty('truncated', truncated)
    })

    it('leaves truncated out when the server does not send it', async () => {
      mockFetch.mockResolvedValueOnce(
        createMockResponse({ data: [{ n: 1 }], columns: ['n'], row_count: 1 })
      )

      const result = await queryClient.query('graph_123', 'MATCH (n) RETURN n')

      expect(result).not.toHaveProperty('truncated')
    })

    it('should handle query with parameters', async () => {
      mockFetch.mockResolvedValueOnce(
        createMockResponse({
          data: [{ name: 'Alice' }],
          columns: ['name'],
          row_count: 1,
          execution_time_ms: 20,
        })
      )

      const result = await queryClient.executeQuery(
        'graph_123',
        {
          query: 'MATCH (n:Person {age: $age}) RETURN n.name',
          parameters: { age: 30 },
        },
        { mode: 'sync' }
      )

      const queryResult = result as any
      expect(queryResult.data).toHaveLength(1)
      expect(queryResult.data[0].name).toBe('Alice')
    })

    it('should default row_count if not provided', async () => {
      mockFetch.mockResolvedValueOnce(
        createMockResponse({
          data: [{ a: 1 }, { b: 2 }, { c: 3 }],
          columns: ['value'],
        })
      )

      const result = await queryClient.executeQuery('graph_123', {
        query: 'RETURN 1',
      })

      const queryResult = result as any
      expect(queryResult.row_count).toBe(3) // Should default to data.length
    })

    it('should default execution_time_ms if not provided', async () => {
      mockFetch.mockResolvedValueOnce(
        createMockResponse({
          data: [],
          columns: [],
        })
      )

      const result = await queryClient.executeQuery('graph_123', {
        query: 'RETURN 1',
      })

      const queryResult = result as any
      expect(queryResult.execution_time_ms).toBe(0)
    })
  })

  describe('executeQuery - queued response', () => {
    it('should throw QueuedQueryError when maxWait is 0', async () => {
      mockFetch.mockResolvedValueOnce(
        createMockResponse({
          status: 'queued',
          operation_id: 'op_123',
          queue_position: 5,
          estimated_wait_seconds: 30,
          message: 'Query queued',
        })
      )

      await expect(
        queryClient.executeQuery(
          'graph_123',
          { query: 'RETURN 1' },
          { maxWait: 0 } // Don't wait for queued queries
        )
      ).rejects.toThrow(QueuedQueryError)
    })

    it('should call onQueueUpdate when query is queued', async () => {
      mockFetch.mockResolvedValueOnce(
        createMockResponse({
          status: 'queued',
          operation_id: 'op_123',
          queue_position: 3,
          estimated_wait_seconds: 15,
          message: 'Query queued',
        })
      )

      const queueUpdates: Array<{ position: number; wait: number }> = []

      try {
        await queryClient.executeQuery(
          'graph_123',
          { query: 'RETURN 1' },
          {
            maxWait: 0,
            onQueueUpdate: (position, estimatedWait) => {
              queueUpdates.push({ position, wait: estimatedWait })
            },
          }
        )
      } catch (error) {
        // Expected to throw QueuedQueryError
        expect(error).toBeInstanceOf(QueuedQueryError)
        expect((error as QueuedQueryError).queueInfo.queue_position).toBe(3)
      }

      expect(queueUpdates).toHaveLength(1)
      expect(queueUpdates[0].position).toBe(3)
      expect(queueUpdates[0].wait).toBe(15)
    })
  })

  describe('executeQuery - error handling', () => {
    it('should throw error for unexpected response format', async () => {
      mockFetch.mockResolvedValueOnce(
        createMockResponse({
          unexpected: 'format',
        })
      )

      await expect(queryClient.executeQuery('graph_123', { query: 'RETURN 1' })).rejects.toThrow(
        'Unexpected response format'
      )
    })

    it('should handle fetch errors', async () => {
      mockFetch.mockRejectedValueOnce(new Error('Network error'))

      await expect(queryClient.executeQuery('graph_123', { query: 'RETURN 1' })).rejects.toThrow(
        'Network error'
      )
    })
  })

  describe('query (convenience method)', () => {
    it('should execute a simple query', async () => {
      mockFetch.mockResolvedValueOnce(
        createMockResponse({
          data: [{ result: 42 }],
          columns: ['result'],
          row_count: 1,
          execution_time_ms: 10,
        })
      )

      const result = await queryClient.query('graph_123', 'RETURN 42 as result')

      expect(result.data).toHaveLength(1)
      expect(result.data[0].result).toBe(42)
    })

    it('should execute query with parameters', async () => {
      mockFetch.mockResolvedValueOnce(
        createMockResponse({
          data: [{ sum: 10 }],
          columns: ['sum'],
          row_count: 1,
          execution_time_ms: 5,
        })
      )

      const result = await queryClient.query('graph_123', 'RETURN $a + $b as sum', {
        a: 3,
        b: 7,
      })

      expect(result.data[0].sum).toBe(10)
    })
  })

  describe('executeQuery - stream mode with NDJSON', () => {
    it('should parse NDJSON streaming response', async () => {
      const ndjsonBody = [
        '{"columns":["name","age"],"rows":[["Alice",30],["Bob",25]]}',
        '{"rows":[["Charlie",35]]}',
        '',
      ].join('\n')

      // Create a ReadableStream from the NDJSON string
      const stream = new ReadableStream({
        start(controller) {
          controller.enqueue(new TextEncoder().encode(ndjsonBody))
          controller.close()
        },
      })

      const mockStreamResponse = {
        data: undefined,
        error: undefined,
        response: {
          ok: true,
          status: 200,
          headers: new Headers({ 'content-type': 'application/x-ndjson' }),
          body: stream,
          json: async () => ({}),
        },
      }

      // Mock the SDK function via fetch
      mockFetch.mockResolvedValueOnce({
        ok: true,
        status: 200,
        headers: new Headers({ 'content-type': 'application/x-ndjson' }),
        body: stream,
        json: async () => mockStreamResponse,
        text: async () => JSON.stringify(mockStreamResponse),
      })

      // We can't easily test the full stream mode through the SDK mock
      // because the SDK parses the response. Test the NDJSON parser directly instead.
      const parser = (queryClient as any).parseNDJSONResponse.bind(queryClient)

      const ndjsonStream = new ReadableStream({
        start(controller) {
          controller.enqueue(
            new TextEncoder().encode(
              '{"columns":["name"],"rows":[["Alice"],["Bob"]]}\n{"rows":[["Charlie"]]}\n' +
                '{"complete":true}\n'
            )
          )
          controller.close()
        },
      })

      const mockResp = {
        body: ndjsonStream,
        headers: new Headers({ 'content-type': 'application/x-ndjson' }),
      }

      const result = await parser(mockResp, 'graph_1')

      expect(result.columns).toEqual(['name'])
      expect(result.data).toEqual([['Alice'], ['Bob'], ['Charlie']])
      expect(result.row_count).toBe(3)
      expect(result.graph_id).toBe('graph_1')
    })

    it.each([true, false, undefined])(
      'carries truncated: %s from the final line',
      async (truncated) => {
        const parser = (queryClient as any).parseNDJSONResponse.bind(queryClient)
        const final = JSON.stringify({ complete: true, truncated })
        const body = new Response(`{"columns":["n"],"rows":[[1]]}\n${final}\n`).body

        const result = await parser({ body }, 'graph_1')

        expect(result.data).toEqual([[1]])
        expect(result.truncated).toBe(truncated)
        expect('truncated' in result).toBe(truncated !== undefined)
      }
    )

    it('should handle NDJSON with data key instead of rows', async () => {
      const parser = (queryClient as any).parseNDJSONResponse.bind(queryClient)

      const stream = new ReadableStream({
        start(controller) {
          controller.enqueue(
            new TextEncoder().encode(
              '{"columns":["id"],"data":[{"id":1},{"id":2}],"execution_time_ms":50}\n' +
                '{"complete":true}\n'
            )
          )
          controller.close()
        },
      })

      const result = await parser({ body: stream }, 'graph_1')

      expect(result.data).toEqual([{ id: 1 }, { id: 2 }])
      expect(result.row_count).toBe(2)
      expect(result.execution_time_ms).toBe(50)
    })

    it('should throw on NDJSON parse errors', async () => {
      const parser = (queryClient as any).parseNDJSONResponse.bind(queryClient)

      const stream = new ReadableStream({
        start(controller) {
          controller.enqueue(new TextEncoder().encode('not valid json\n'))
          controller.close()
        },
      })

      await expect(parser({ body: stream }, 'graph_1')).rejects.toThrow('NDJSON parsing failed')
    })

    it('should throw when body is not readable', async () => {
      const parser = (queryClient as any).parseNDJSONResponse.bind(queryClient)

      await expect(parser({ body: null }, 'graph_1')).rejects.toThrow(
        'Response body is not readable'
      )
    })

    it('should track max execution_time_ms across chunks', async () => {
      const parser = (queryClient as any).parseNDJSONResponse.bind(queryClient)

      const stream = new ReadableStream({
        start(controller) {
          controller.enqueue(
            new TextEncoder().encode(
              '{"columns":["x"],"rows":[[1]],"execution_time_ms":10}\n' +
                '{"rows":[[2]],"execution_time_ms":50}\n' +
                '{"rows":[[3]],"execution_time_ms":25}\n' +
                '{"complete":true}\n'
            )
          )
          controller.close()
        },
      })

      const result = await parser({ body: stream }, 'graph_1')

      expect(result.execution_time_ms).toBe(50) // max across chunks
      expect(result.row_count).toBe(3)
    })
  })

  describe('streamQuery', () => {
    it('should yield all data items when result is non-streaming', async () => {
      mockFetch.mockResolvedValueOnce(
        createMockResponse({
          data: [{ id: 1 }, { id: 2 }, { id: 3 }],
          columns: ['id'],
          row_count: 3,
          execution_time_ms: 10,
        })
      )

      const items: any[] = []
      for await (const item of queryClient.streamQuery('graph_1', 'MATCH (n) RETURN n')) {
        items.push(item)
      }

      expect(items).toEqual([{ id: 1 }, { id: 2 }, { id: 3 }])
    })
  })

  describe('close', () => {
    it('should close without error when no SSE client exists', () => {
      expect(() => queryClient.close()).not.toThrow()
    })

    it('should be safe to call multiple times', () => {
      queryClient.close()
      expect(() => queryClient.close()).not.toThrow()
    })
  })

  describe('QueuedQueryError', () => {
    it('should create error with queue info', () => {
      const queueInfo = {
        status: 'queued' as const,
        operation_id: 'op_123',
        queue_position: 5,
        estimated_wait_seconds: 30,
        message: 'Query queued',
      }

      const error = new QueuedQueryError(queueInfo)

      expect(error.message).toBe('Query was queued')
      expect(error.name).toBe('QueuedQueryError')
      expect(error.queueInfo).toEqual(queueInfo)
    })

    it('should be instanceof Error', () => {
      const error = new QueuedQueryError({
        status: 'queued',
        operation_id: 'op_1',
        queue_position: 1,
        estimated_wait_seconds: 5,
        message: 'Queued',
      })

      expect(error).toBeInstanceOf(Error)
      expect(error).toBeInstanceOf(QueuedQueryError)
    })
  })
})

describe('QueryClient request options', () => {
  let mockFetch: any

  beforeEach(() => {
    mockFetch = vi.fn()
    globalThis.fetch = mockFetch
  })

  it('sends the query timeout in the body and the chunk size as chunk_size', async () => {
    mockFetch.mockResolvedValueOnce(createMockResponse({ data: [], columns: [] }))
    const client = new QueryClient({ baseUrl: 'http://localhost:8000' })

    await client.executeQuery(
      'graph_123',
      { query: 'MATCH (n) RETURN n', timeout: 120 },
      { mode: 'sync', chunkSize: 500 }
    )

    const req = mockFetch.mock.calls[0][0] as Request
    expect(new URL(req.url).searchParams.get('chunk_size')).toBe('500')
    expect(JSON.parse(await req.text())).toMatchObject({ timeout: 120 })
  })

  it('leaves both off when not given', async () => {
    mockFetch.mockResolvedValueOnce(createMockResponse({ data: [], columns: [] }))
    const client = new QueryClient({ baseUrl: 'http://localhost:8000' })

    await client.executeQuery('graph_123', { query: 'RETURN 1' })

    const req = mockFetch.mock.calls[0][0] as Request
    expect(new URL(req.url).searchParams.has('chunk_size')).toBe(false)
    expect(JSON.parse(await req.text())).not.toHaveProperty('timeout')
  })
})

describe('QueryClient queued query stream', () => {
  let mockFetch: any
  let net: StreamFetch

  beforeEach(() => {
    mockFetch = vi.fn()
    net = installStreamFetch(mockFetch)
  })

  const queued = () =>
    createMockResponse({
      status: 'queued',
      operation_id: 'op_q',
      queue_position: 1,
      estimated_wait_seconds: 2,
      message: 'Query queued',
    })

  it('resolves from operation_completed even though the stream closes after it', async () => {
    mockFetch.mockResolvedValueOnce(queued())
    const client = new QueryClient({ baseUrl: 'http://localhost:8000' })

    const pending = client.executeQuery('graph_123', { query: 'RETURN 1' })
    const stream = await net.opened()
    stream.send('operation_completed', {
      result: { data: [{ n: 1 }], columns: ['n'], row_count: 1 },
    })

    await expect(pending).resolves.toMatchObject({ data: [{ n: 1 }], row_count: 1 })
  })

  it('counts the rows of a queued result that states no row_count', async () => {
    mockFetch.mockResolvedValueOnce(queued())
    const client = new QueryClient({ baseUrl: 'http://localhost:8000' })

    const pending = client.executeQuery('graph_123', { query: 'RETURN 1' })
    const stream = await net.opened()
    stream.send('operation_completed', { result: { data: [{ n: 1 }, { n: 2 }], columns: ['n'] } })

    await expect(pending).resolves.toHaveProperty('row_count', 2)
  })

  it('rejects when the client is closed while it waits', async () => {
    mockFetch.mockResolvedValueOnce(queued())
    const client = new QueryClient({ baseUrl: 'http://localhost:8000' })

    const pending = client.executeQuery('graph_123', { query: 'RETURN 1' })
    await net.opened()
    client.close()

    await expect(pending).rejects.toThrow('Query stream closed before the query completed')
  })

  it.each([true, false])('carries truncated: %s from the queued result', async (truncated) => {
    mockFetch.mockResolvedValueOnce(queued())
    const client = new QueryClient({ baseUrl: 'http://localhost:8000' })

    const pending = client.executeQuery('graph_123', { query: 'RETURN 1' })
    const stream = await net.opened()
    stream.send('operation_completed', {
      result: { data: [{ n: 1 }], columns: ['n'], row_count: 1, truncated },
    })

    await expect(pending).resolves.toHaveProperty('truncated', truncated)
  })

  describe('once its stream is lost', () => {
    const lose = async () => {
      mockFetch.mockResolvedValueOnce(queued())
      const client = new QueryClient({ baseUrl: 'http://localhost:8000' })
      const pending = client.executeQuery('graph_123', { query: 'RETURN 1' })
      pending.catch(() => {})
      const stream = await net.opened()
      stream.send('error', { error: 'Too many concurrent SSE connections (limit: 3)' })
      return { client, pending }
    }

    it('takes the rows, and the row cap, from status', async () => {
      mockFetch.mockResolvedValueOnce(queued()).mockResolvedValueOnce(
        createMockResponse({
          status: 'completed',
          result: { data: [{ n: 1 }], columns: ['n'], row_count: 1, truncated: true },
        })
      )
      const client = new QueryClient({ baseUrl: 'http://localhost:8000' })
      const pending = client.executeQuery('graph_123', { query: 'RETURN 1' })
      const stream = await net.opened()
      stream.send('error', { error: 'stream failed' })

      await expect(pending).resolves.toMatchObject({
        data: [{ n: 1 }],
        columns: ['n'],
        row_count: 1,
        truncated: true,
      })
    })

    it.each([
      [{ status: 'failed', error: 'Out of memory' }, 'Out of memory'],
      [{ status: 'cancelled' }, 'Query cancelled'],
      [{ status: 'awaiting_input' }, 'the operation is awaiting input'],
      // An empty result would read as a query that matched nothing.
      [{ status: 'completed' }, 'its status carries no result'],
    ])('rejects when status answers %o', async (answer, message) => {
      mockFetch.mockImplementation(async () => createMockResponse(answer))
      const { pending } = await lose()

      await expect(pending).rejects.toThrow(message)
    })

    it('rejects at once on close() while a status call hangs', async () => {
      mockFetch.mockImplementation(() => new Promise(() => {}))
      const { client, pending } = await lose()
      await vi.waitFor(() => expect(mockFetch).toHaveBeenCalledTimes(2))

      client.close()

      await expect(pending).rejects.toThrow('Query stream closed before the query completed')
    })
  })

  it('ends every queued query on close(), not only the last', async () => {
    mockFetch.mockImplementation(async () => queued())
    const client = new QueryClient({ baseUrl: 'http://localhost:8000' })
    const first = client.executeQuery('graph_123', { query: 'RETURN 1' })
    const second = client.executeQuery('graph_123', { query: 'RETURN 2' })
    first.catch(() => {})
    second.catch(() => {})
    await net.opened(2)

    client.close()

    await expect(first).rejects.toThrow('Query stream closed')
    await expect(second).rejects.toThrow('Query stream closed')
  })
})

describe('QueryClient NDJSON stream', () => {
  const encoder = new TextEncoder()
  let body: ReadableStreamDefaultController<Uint8Array>
  let sent: Request | undefined

  const line = (chunk: unknown) => body.enqueue(encoder.encode(JSON.stringify(chunk) + '\n'))
  const complete = { complete: true, total_rows: 3, execution_time_ms: 12 }

  async function settlesWithin<T>(promise: Promise<T>, ms: number) {
    const outcome = promise.then(
      (value) => ({ value }),
      (error: Error) => ({ error })
    )
    const pending = new Promise<'pending'>((resolve) => setTimeout(() => resolve('pending'), ms))
    return Promise.race([outcome, pending])
  }

  beforeEach(() => {
    sent = undefined
    globalThis.fetch = vi.fn(async (input: Request) => {
      sent = input
      const stream = new ReadableStream<Uint8Array>({
        start: (controller) => {
          body = controller
        },
      })
      input.signal?.addEventListener('abort', () => {
        try {
          body.error(input.signal.reason)
        } catch {
          // Already finished.
        }
      })
      return new Response(stream, {
        status: 200,
        headers: { 'content-type': 'application/x-ndjson' },
      })
    }) as unknown as typeof fetch
  })

  it('yields the first rows before the response has finished', async () => {
    const client = new QueryClient({ baseUrl: 'http://localhost:8000' })
    const rows = client.streamQuery('graph_1', 'MATCH (n) RETURN n', undefined, 10)

    const first = rows.next()
    await vi.waitFor(() => expect(sent).toBeDefined())
    line({ chunk_index: 0, columns: ['n'], rows: [['a'], ['b']] })

    expect(await settlesWithin(first, 500)).toEqual({ value: { value: ['a'], done: false } })
    client.close()
  })

  it('stops a stream in flight on close()', async () => {
    const client = new QueryClient({ baseUrl: 'http://localhost:8000' })
    const rows = client.streamQuery('graph_1', 'MATCH (n) RETURN n')

    const first = rows.next()
    await vi.waitFor(() => expect(sent).toBeDefined())
    client.close()

    const outcome = await settlesWithin(first, 500)
    expect(outcome).toMatchObject({ error: expect.any(Error) })
    expect(sent!.signal.aborted).toBe(true)
  })

  it('yields every row and ends on the final chunk', async () => {
    const client = new QueryClient({ baseUrl: 'http://localhost:8000' })
    const collected: unknown[] = []

    const done = (async () => {
      for await (const row of client.streamQuery('graph_1', 'MATCH (n) RETURN n')) {
        collected.push(row)
      }
    })()
    await vi.waitFor(() => expect(sent).toBeDefined())
    line({ chunk_index: 0, columns: ['n'], rows: [['a'], ['b']] })
    line({ chunk_index: 1, rows: [['c']] })
    line(complete)
    body.close()

    await done
    expect(collected).toEqual([['a'], ['b'], ['c']])
  })

  it.each([
    [true, 1],
    [false, 0],
    [undefined, 0],
  ])('warns only when the final line says truncated: %s', async (truncated, warnings) => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    const client = new QueryClient({ baseUrl: 'http://localhost:8000' })
    const rows = client.streamQuery('graph_1', 'MATCH (n) RETURN n')

    const first = rows.next()
    await vi.waitFor(() => expect(sent).toBeDefined())
    line({ chunk_index: 0, columns: ['n'], rows: [['a']] })
    line({ ...complete, truncated })
    body.close()

    await expect(first).resolves.toEqual({ value: ['a'], done: false })
    await expect(rows.next()).resolves.toMatchObject({ done: true })
    expect(warn).toHaveBeenCalledTimes(warnings)
    warn.mockRestore()
  })

  it("throws on the server's in-band error after rows have gone out", async () => {
    const client = new QueryClient({ baseUrl: 'http://localhost:8000' })
    const collected: unknown[] = []

    const done = (async () => {
      for await (const row of client.streamQuery('graph_1', 'MATCH (n) RETURN n')) {
        collected.push(row)
      }
    })()
    await vi.waitFor(() => expect(sent).toBeDefined())
    line({ chunk_index: 0, columns: ['n'], rows: [['a']] })
    line({ error: 'Query execution timeout', error_type: 'TimeoutError' })
    body.close()

    await expect(done).rejects.toThrow('Query execution timeout')
    expect(collected).toEqual([['a']])
  })

  it('throws when the stream ends without the final chunk', async () => {
    const client = new QueryClient({ baseUrl: 'http://localhost:8000' })

    const done = (async () => {
      const rows = client.streamQuery('graph_1', 'MATCH (n) RETURN n')
      while (!(await rows.next()).done) {
        // drain
      }
    })()
    await vi.waitFor(() => expect(sent).toBeDefined())
    line({ chunk_index: 0, columns: ['n'], rows: [['a']] })
    body.close()

    await expect(done).rejects.toThrow('ended before the query completed')
  })

  it('rejects a stream-mode executeQuery that ends without the final chunk', async () => {
    const client = new QueryClient({ baseUrl: 'http://localhost:8000' })

    const result = client.executeQuery(
      'graph_1',
      { query: 'MATCH (n) RETURN n' },
      { mode: 'stream' }
    )
    await vi.waitFor(() => expect(sent).toBeDefined())
    line({ chunk_index: 0, columns: ['n'], rows: [['a']] })
    body.close()

    await expect(result).rejects.toThrow('ended before the query completed')
  })

  it('does not count a slow reader against the timeout', async () => {
    const client = new QueryClient({ baseUrl: 'http://localhost:8000', timeout: 100 })
    const rows = client.streamQuery('graph_1', 'MATCH (n) RETURN n')

    const first = rows.next()
    await vi.waitFor(() => expect(sent).toBeDefined(), { interval: 5 })
    line({ chunk_index: 0, columns: ['n'], rows: [['a']] })
    line({ chunk_index: 1, rows: [['b']] })
    line(complete)
    body.close()
    await first
    await new Promise((resolve) => setTimeout(resolve, 250))

    expect(await rows.next()).toEqual({ value: ['b'], done: false })
    expect(await rows.next()).toEqual({ value: undefined, done: true })
  })

  it('waits for a stream as long as the time limit the request asks for', async () => {
    const client = new QueryClient({ baseUrl: 'http://localhost:8000', timeout: 50 })
    const result = client.executeQuery(
      'graph_1',
      { query: 'MATCH (n) RETURN n', timeout: 5 },
      { mode: 'stream' }
    )
    result.catch(() => {})
    await vi.waitFor(() => expect(sent).toBeDefined())
    await new Promise((resolve) => setTimeout(resolve, 150))
    line({ chunk_index: 0, columns: ['n'], rows: [['a']] })
    line(complete)
    body.close()

    await expect(result).resolves.toMatchObject({ data: [['a']] })
  })

  it('ends a stream that stalls for longer than the timeout', async () => {
    const client = new QueryClient({ baseUrl: 'http://localhost:8000', timeout: 150 })
    const rows = client.streamQuery('graph_1', 'MATCH (n) RETURN n')

    const first = rows.next()
    await vi.waitFor(() => expect(sent).toBeDefined(), { interval: 5 })
    line({ chunk_index: 0, columns: ['n'], rows: [['a']] })
    await first
    const second = rows.next()

    expect(await settlesWithin(second, 1000)).toMatchObject({ error: expect.any(Error) })
  })
})

describe('QueryClient refused queries', () => {
  let mockFetch: any
  const client = new QueryClient({
    baseUrl: 'http://localhost:8000',
    headers: { 'X-API-Key': 'test-key' },
  })

  beforeEach(() => {
    mockFetch = vi.fn()
    globalThis.fetch = mockFetch
  })

  it('throws RoboSystemsApiError with the status and server detail', async () => {
    mockFetch.mockResolvedValueOnce(
      createMockResponse(
        { detail: 'Invalid API key or access denied to graph' },
        { ok: false, status: 403 }
      )
    )
    const err = await client.query('kg_other', 'MATCH (n) RETURN n').catch((e) => e)
    expect(err).toBeInstanceOf(RoboSystemsApiError)
    expect(err.status).toBe(403)
    expect(err.detail).toBe('Invalid API key or access denied to graph')
    expect(err.message).toBe('Query failed: 403 Invalid API key or access denied to graph')
  })

  it('throws the same error from streamQuery', async () => {
    mockFetch.mockResolvedValueOnce(
      createMockResponse({ detail: 'Not Found' }, { ok: false, status: 404 })
    )
    const err = await client
      .streamQuery('kg_missing', 'MATCH (n) RETURN n')
      .next()
      .catch((e) => e)
    expect(err).toBeInstanceOf(RoboSystemsApiError)
    expect(err.status).toBe(404)
    expect(err.message).toBe('Query failed: 404 Not Found')
  })
})

describe('QueryClient time limit', () => {
  // The client's own timeout, the request's limit, and the HTTP deadline due.
  it.each([
    [undefined, undefined, 60_000],
    [undefined, 300, 310_000],
    [undefined, 30, 60_000],
    [1_000, 5, 15_000],
    [600_000, 300, 600_000],
  ])('client %s ms, request %s s: waits %i ms', async (timeout, limit, expected) => {
    const mockFetch = vi.fn(async () =>
      createMockResponse({ data: [], columns: ['n'], row_count: 0 })
    )
    globalThis.fetch = mockFetch as any
    const deadline = vi.spyOn(AbortSignal, 'timeout')
    const client = new QueryClient({ baseUrl: 'http://localhost:8000', timeout })

    await client.executeQuery('graph_1', { query: 'RETURN 1', timeout: limit })

    expect(deadline.mock.calls).toEqual([[expected]])
    deadline.mockRestore()
  })
})
