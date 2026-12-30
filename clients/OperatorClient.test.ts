import { beforeEach, describe, expect, it, vi } from 'vitest'
import { installStreamFetch, steppingClock, tick, type StreamFetch } from '../test/sseStream'
import {
  OperatorClient,
  OperatorRequestError,
  OperatorRunError,
  QueuedOperatorError,
} from './OperatorClient'
import { RoboSystemsApiError } from './rest'

// Helper to create proper mock Response objects
/** The JSON body of the one request the generated client sent: a `Request`, not `(url, init)`. */
async function sentBody(mockFetch: any): Promise<Record<string, any>> {
  const sent = mockFetch.mock.calls[0][0]
  const text =
    typeof sent === 'string' ? mockFetch.mock.calls[0][1]?.body : await sent.clone().text()
  return JSON.parse(text)
}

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

describe('OperatorClient', () => {
  let client: OperatorClient
  let mockFetch: any
  let net: StreamFetch

  beforeEach(() => {
    client = new OperatorClient({
      baseUrl: 'http://localhost:8000',
      token: 'test-token',
      headers: { 'X-API-Key': 'test-key' },
    })

    mockFetch = vi.fn()
    net = installStreamFetch(mockFetch)
    vi.clearAllMocks()
  })

  // ── executeQuery ──────────────────────────────────────────────────────

  describe('executeQuery', () => {
    it('should handle immediate sync response', async () => {
      mockFetch.mockResolvedValueOnce(
        createMockResponse({
          content: 'Revenue increased 15% year-over-year.',
          operator_used: 'financial',
          mode_used: 'standard',
          metadata: { sources: ['10-K'] },
          tokens_used: { prompt_tokens: 500, completion_tokens: 100, total_tokens: 600 },
          confidence_score: 0.92,
          execution_time: 1.5,
        })
      )

      const result = await client.executeQuery('graph_1', {
        message: 'What was revenue growth?',
      })

      expect(result.content).toBe('Revenue increased 15% year-over-year.')
      expect(result.operator_used).toBe('financial')
      expect(result.mode_used).toBe('standard')
      expect(result.metadata).toEqual({ sources: ['10-K'] })
      expect(result.tokens_used).toEqual({
        prompt_tokens: 500,
        completion_tokens: 100,
        total_tokens: 600,
      })
      expect(result.confidence_score).toBe(0.92)
      expect(result.execution_time).toBe(1.5)
      expect(result.timestamp).toBeDefined()
    })

    it('should accept full request options', async () => {
      mockFetch.mockResolvedValueOnce(
        createMockResponse({
          content: 'Answer',
          operator_used: 'rag',
          mode_used: 'quick',
        })
      )

      const result = await client.executeQuery('graph_1', {
        message: 'test query',
        history: [{ role: 'user', content: 'prior question' }],
        context: { fiscal_year: 2024 },
        mode: 'extended',
        enableRag: true,
        forceExtendedAnalysis: true,
        threadId: 'thr_01ABC',
      })

      expect(result.content).toBe('Answer')
      expect(mockFetch).toHaveBeenCalledTimes(1)
      // The thread id rides the body under the API's name.
      const sent = await sentBody(mockFetch)
      expect(sent.thread_id).toBe('thr_01ABC')
      expect(sent.history).toEqual([{ role: 'user', content: 'prior question' }])
    })

    it('sends no thread field when the request is unthreaded, and names a sync run', async () => {
      mockFetch.mockResolvedValueOnce(
        createMockResponse({
          content: 'Answer',
          operator_used: 'analyst',
          mode_used: 'standard',
          operation_id: 'op_sync_1',
        })
      )

      const result = await client.executeQuery('graph_1', { message: 'test query' })

      const sent = await sentBody(mockFetch)
      expect(sent).not.toHaveProperty('thread_id')
      expect(result.operation_id).toBe('op_sync_1')
    })

    it('should throw QueuedOperatorError when maxWait is 0', async () => {
      mockFetch.mockResolvedValueOnce(
        createMockResponse({
          status: 'queued',
          operation_id: 'op_123',
          message: 'Operator execution queued',
        })
      )

      try {
        await client.executeQuery('graph_1', { message: 'complex query' }, { maxWait: 0 })
        expect.fail('Should have thrown')
      } catch (error) {
        expect(error).toBeInstanceOf(QueuedOperatorError)
        const queuedError = error as QueuedOperatorError
        expect(queuedError.queueInfo.operation_id).toBe('op_123')
        expect(queuedError.message).toBe('Operator execution was queued')
      }
    })

    it('should throw on unexpected response format', async () => {
      mockFetch.mockResolvedValueOnce(
        createMockResponse({
          unexpected: 'data',
        })
      )

      await expect(client.executeQuery('graph_1', { message: 'test' })).rejects.toThrow(
        'Unexpected response format from operator endpoint'
      )
    })

    it('should wait for SSE completion when queued', async () => {
      // Return a queued response
      mockFetch.mockResolvedValueOnce(
        createMockResponse({
          operation_id: 'op_456',
          message: 'Queued',
        })
      )

      const pending = client.executeQuery('graph_1', { message: 'test' })

      const stream = await net.opened()
      expect(new URL(stream.url).pathname).toBe('/v1/operations/op_456/stream')
      stream.send('operator_completed', {
        content: 'Done',
        operator_used: 'analyst',
        mode_used: 'standard',
      })

      await expect(pending).resolves.toMatchObject({
        content: 'Done',
        operator_used: 'analyst',
        operation_id: 'op_456',
      })
    })
  })

  // ── executeOperator ──────────────────────────────────────────────────────

  describe('executeOperator', () => {
    it('should handle immediate sync response for specific operator', async () => {
      mockFetch.mockResolvedValueOnce(
        createMockResponse({
          content: 'Financial analysis complete.',
          operator_used: 'financial',
          mode_used: 'extended',
          confidence_score: 0.95,
          execution_time: 3.2,
        })
      )

      const result = await client.executeOperator('graph_1', 'financial', {
        message: 'Analyze Q3 earnings',
      })

      expect(result.content).toBe('Financial analysis complete.')
      expect(result.operator_used).toBe('financial')
      expect(result.mode_used).toBe('extended')
      expect(result.confidence_score).toBe(0.95)
    })

    it('should throw QueuedOperatorError when maxWait is 0', async () => {
      mockFetch.mockResolvedValueOnce(
        createMockResponse({
          operation_id: 'op_789',
          message: 'Queued for financial operator',
        })
      )

      await expect(
        client.executeOperator('graph_1', 'financial', { message: 'test' }, { maxWait: 0 })
      ).rejects.toThrow(QueuedOperatorError)
    })

    it('should throw on unexpected response format', async () => {
      mockFetch.mockResolvedValueOnce(createMockResponse({ weird: true }))

      await expect(
        client.executeOperator('graph_1', 'research', { message: 'test' })
      ).rejects.toThrow('Unexpected response format from operator endpoint')
    })

    it('should execute specific operator type', async () => {
      mockFetch.mockResolvedValueOnce(
        createMockResponse({
          content: 'RAG result',
          operator_used: 'rag',
          mode_used: 'quick',
        })
      )

      const result = await client.executeOperator('graph_1', 'rag', { message: 'search docs' })

      expect(result.content).toBe('RAG result')
      expect(result.operator_used).toBe('rag')
      expect(mockFetch).toHaveBeenCalledTimes(1)
    })
  })

  // ── Convenience methods ───────────────────────────────────────────────

  describe('query', () => {
    it('should execute auto-select query', async () => {
      mockFetch.mockResolvedValueOnce(
        createMockResponse({
          content: 'Auto-selected answer',
          operator_used: 'rag',
          mode_used: 'quick',
        })
      )

      const result = await client.query('graph_1', 'What is revenue?', { year: 2024 })

      expect(result.content).toBe('Auto-selected answer')
      expect(result.operator_used).toBe('rag')
      expect(mockFetch).toHaveBeenCalledTimes(1)
    })
  })

  // ── close ─────────────────────────────────────────────────────────────

  describe('close', () => {
    it('should close without error when no SSE client exists', () => {
      expect(() => client.close()).not.toThrow()
    })

    it('should be safe to call close multiple times', () => {
      client.close()
      expect(() => client.close()).not.toThrow()
    })
  })

  // ── QueuedOperatorError ──────────────────────────────────────────────────

  describe('QueuedOperatorError', () => {
    it('should create error with queue info', () => {
      const queueInfo = {
        status: 'queued' as const,
        operation_id: 'op_test',
        message: 'Queued for processing',
        sse_endpoint: '/v1/operations/op_test/stream',
      }

      const error = new QueuedOperatorError(queueInfo)

      expect(error.message).toBe('Operator execution was queued')
      expect(error.name).toBe('QueuedOperatorError')
      expect(error.queueInfo).toEqual(queueInfo)
      expect(error).toBeInstanceOf(Error)
    })
  })

  // ── Constructor ───────────────────────────────────────────────────────

  describe('constructor', () => {
    it('should create with minimal config', () => {
      const c = new OperatorClient({ baseUrl: 'http://localhost:8000' })
      expect(c).toBeInstanceOf(OperatorClient)
    })

    it('should accept all config options', () => {
      const c = new OperatorClient({
        baseUrl: 'http://localhost:8000',
        credentials: 'include',
        headers: { Authorization: 'Bearer token' },
        token: 'jwt-token',
      })
      expect(c).toBeInstanceOf(OperatorClient)
    })
  })
})

// ── queued runs: stream and polling fallback ─────────────────────────────

const queuedResponse = (operationId: string) =>
  createMockResponse({ status: 'queued', operation_id: operationId, message: 'Queued' })

const completedResult = {
  content: 'Burn is ~$1,500/month.',
  operator_used: 'analyst',
  mode_used: 'standard',
  metadata: { sources: ['ledger'] },
  tokens_used: { prompt_tokens: 10, completion_tokens: 5, total_tokens: 15 },
  execution_time: 21.2,
}

describe('OperatorClient queued runs', () => {
  let mockFetch: any
  let net: StreamFetch

  /** Stream connects the client attempted: every fetch that did not reach the REST mock. */
  const connectAttempts = () => net.fetch.mock.calls.length - mockFetch.mock.calls.length

  /** The next connect is refused before it opens, the way a 401/403/404 on the stream URL is. */
  const refuseNextConnect = () =>
    net.answerNext(new Response(JSON.stringify({ detail: 'Token expired' }), { status: 401 }))

  beforeEach(() => {
    mockFetch = vi.fn()
    net = installStreamFetch(mockFetch)
    vi.clearAllMocks()
  })

  it('resolves from the operation_completed event on the stream', async () => {
    const client = new OperatorClient({ baseUrl: 'http://localhost:8000', token: 'jwt' })
    mockFetch.mockResolvedValueOnce(queuedResponse('op_456'))

    const pending = client.executeQuery('graph_1', { message: 'burn rate?' })
    const stream = await net.opened()

    expect(stream.url).toContain('/v1/operations/op_456/stream')
    stream.send('operation_progress', { message: 'Working', progress_percentage: 40 })
    stream.send('operation_completed', { message: 'done', result: completedResult })

    const result = await pending
    expect(result.content).toBe(completedResult.content)
    expect(result.operator_used).toBe('analyst')
    expect(result.execution_time).toBe(21.2)
    expect(result.error_details).toBeUndefined()
    // A followed run names itself, so its record can be read back.
    expect(result.operation_id).toBe('op_456')
    // Only the submit hit the network — no polling when the stream works.
    expect(mockFetch).toHaveBeenCalledTimes(1)
  })

  it('opens the stream with the token the provider returns now, not at construction', async () => {
    let current = 'jwt-old'
    const client = new OperatorClient({
      baseUrl: 'http://localhost:8000',
      token: 'jwt-captured',
      tokenProvider: () => current,
    })
    current = 'jwt-rotated'
    mockFetch.mockResolvedValueOnce(queuedResponse('op_456'))

    const pending = client.executeQuery('graph_1', { message: 'burn rate?' })
    const stream = await net.opened()

    expect(stream.headers.get('Authorization')).toBe('Bearer jwt-rotated')
    expect(stream.url).not.toContain('jwt-rotated')
    expect(new URL(stream.url).searchParams.has('token')).toBe(false)
    stream.send('operation_completed', { result: completedResult })
    await pending
  })

  it('falls back to status polling when the stream cannot open', async () => {
    refuseNextConnect()
    const client = new OperatorClient({ baseUrl: 'http://localhost:8000', token: 'jwt' })
    const onProgress = vi.fn()
    mockFetch
      .mockResolvedValueOnce(queuedResponse('op_456'))
      .mockResolvedValueOnce(
        createMockResponse({
          operation_id: 'op_456',
          status: 'running',
          message: 'Operation is currently executing',
        })
      )
      .mockResolvedValueOnce(
        createMockResponse({
          operation_id: 'op_456',
          status: 'completed',
          result: completedResult,
          message: 'Operation completed successfully',
        })
      )

    const result = await client.executeQuery(
      'graph_1',
      { message: 'burn rate?' },
      { onProgress, pollIntervalMs: 1 }
    )

    expect(result.content).toBe(completedResult.content)
    expect(result.operator_used).toBe('analyst')
    expect(connectAttempts()).toBe(1)
    expect(mockFetch).toHaveBeenCalledTimes(3)
    const statusCall = mockFetch.mock.calls[1][0]
    expect(typeof statusCall === 'string' ? statusCall : statusCall.url).toContain(
      '/v1/operations/op_456/status'
    )
    expect(onProgress).toHaveBeenCalledWith('Live progress unavailable — waiting for the result')
    expect(onProgress).toHaveBeenCalledWith('Operation is currently executing')
  })

  describe('a stream that drops after it opened', () => {
    const completedStatus = () =>
      createMockResponse({
        operation_id: 'op_456',
        status: 'completed',
        result: completedResult,
        message: 'Operation completed successfully',
      })

    it('follows the run over status when the reconnect fails', async () => {
      const client = new OperatorClient({
        baseUrl: 'http://localhost:8000',
        token: 'jwt',
        retryDelay: 1,
      } as any)
      mockFetch
        .mockResolvedValueOnce(queuedResponse('op_456'))
        .mockResolvedValueOnce(completedStatus())

      const pending = client.executeQuery(
        'graph_1',
        { message: 'burn rate?' },
        { pollIntervalMs: 1 }
      )
      const stream = await net.opened()
      // The reconnect is refused before it opens (an expired token, say).
      refuseNextConnect()
      stream.drop()

      const result = await pending
      expect(result.content).toBe(completedResult.content)
      // The stream that dropped, then the one reconnect that was refused.
      expect(connectAttempts()).toBe(2)
      expect(mockFetch).toHaveBeenCalledTimes(2)
    })

    it('follows the run over status once the retries run out', async () => {
      const client = new OperatorClient({
        baseUrl: 'http://localhost:8000',
        token: 'jwt',
        maxRetries: 0,
      } as any)
      mockFetch
        .mockResolvedValueOnce(queuedResponse('op_456'))
        .mockResolvedValueOnce(completedStatus())

      const pending = client.executeQuery(
        'graph_1',
        { message: 'burn rate?' },
        { pollIntervalMs: 1 }
      )
      const stream = await net.opened()
      stream.drop()

      await expect(pending).resolves.toMatchObject({ content: completedResult.content })
      expect(connectAttempts()).toBe(1)
    })

    it('follows the run over status when the server refuses the stream at the connection cap', async () => {
      const client = new OperatorClient({
        baseUrl: 'http://localhost:8000',
        token: 'jwt',
        retryDelay: 1,
      } as any)
      mockFetch
        .mockResolvedValueOnce(queuedResponse('op_456'))
        .mockResolvedValueOnce(completedStatus())

      const pending = client.executeQuery(
        'graph_1',
        { message: 'burn rate?' },
        { pollIntervalMs: 1 }
      )
      const stream = await net.opened()
      // 200 first, then the server's in-stream `event: error`.
      stream.send('error', { error: 'Too many concurrent SSE connections (limit: 3)' })

      await expect(pending).resolves.toMatchObject({ content: completedResult.content })
      // No reconnect loop: the one stream, then /status.
      await tick()
      expect(connectAttempts()).toBe(1)
      expect(mockFetch).toHaveBeenCalledTimes(2)
    })

    it('rejects, and does not poll, when the client itself is closed', async () => {
      const client = new OperatorClient({ baseUrl: 'http://localhost:8000', token: 'jwt' })
      mockFetch.mockResolvedValueOnce(queuedResponse('op_456'))

      const pending = client.executeQuery('graph_1', { message: 'burn rate?' })
      await net.opened()
      client.close()

      await expect(pending).rejects.toThrow('Operator client closed')
      expect(mockFetch).toHaveBeenCalledTimes(1)
    })

    it('rejects at once when the client is closed while a status call hangs', async () => {
      const client = new OperatorClient({ baseUrl: 'http://localhost:8000', token: 'jwt' })
      mockFetch
        .mockResolvedValueOnce(queuedResponse('op_456'))
        .mockImplementationOnce(() => new Promise(() => {}))

      const pending = client.executeQuery('graph_1', { message: 'burn rate?' })
      const stream = await net.opened()
      stream.send('error', { error: 'stream failed' })
      await vi.waitFor(() => expect(mockFetch).toHaveBeenCalledTimes(2))
      client.close()

      await expect(pending).rejects.toThrow('Operator client closed')
    })

    it('rejects rather than polling a run paused for input', async () => {
      const client = new OperatorClient({ baseUrl: 'http://localhost:8000', token: 'jwt' })
      mockFetch
        .mockResolvedValueOnce(queuedResponse('op_456'))
        .mockResolvedValue(createMockResponse({ status: 'awaiting_input' }))

      const pending = client.executeQuery(
        'graph_1',
        { message: 'burn rate?' },
        { pollIntervalMs: 1 }
      )
      const stream = await net.opened()
      stream.send('error', { error: 'stream failed' })

      await expect(pending).rejects.toThrow('the operation is awaiting input')
      expect(mockFetch).toHaveBeenCalledTimes(2)
    })

    describe('with two runs in flight on one client', () => {
      const url = (input: any) => (typeof input === 'string' ? input : input.url)

      beforeEach(() => {
        mockFetch.mockImplementation(async (input: any) => {
          const path = new URL(url(input)).pathname
          if (path === '/v1/graphs/graph_a/operator') return queuedResponse('op_a')
          if (path === '/v1/graphs/graph_b/operator') return queuedResponse('op_b')
          if (path === '/v1/operations/op_a/status') {
            return createMockResponse({
              operation_id: 'op_a',
              status: 'completed',
              result: completedResult,
            })
          }
          throw new Error(`unexpected request ${path}`)
        })
      })

      it("follows a run over status when its stream drops while another run's is open", async () => {
        const client = new OperatorClient({
          baseUrl: 'http://localhost:8000',
          token: 'jwt',
          retryDelay: 1,
        } as any)

        const runA = client.executeQuery('graph_a', { message: 'a' }, { pollIntervalMs: 1 })
        const streamA = await net.opened(1)
        const runB = client.executeQuery('graph_b', { message: 'b' }, { pollIntervalMs: 1 })
        const streamB = await net.opened(2)
        streamA.send('error', { error: 'Too many concurrent SSE connections (limit: 3)' })

        await expect(runA).resolves.toMatchObject({
          content: completedResult.content,
          operation_id: 'op_a',
        })
        expect(streamB.closed).toBe(false)

        client.close()
        await expect(runB).rejects.toThrow('Operator client closed')
      })

      it('closes every run on close()', async () => {
        const client = new OperatorClient({ baseUrl: 'http://localhost:8000', token: 'jwt' })

        const runA = client.executeQuery('graph_a', { message: 'a' })
        const streamA = await net.opened(1)
        const runB = client.executeQuery('graph_b', { message: 'b' })
        const streamB = await net.opened(2)
        client.close()

        await expect(runA).rejects.toThrow('Operator client closed')
        await expect(runB).rejects.toThrow('Operator client closed')
        expect(streamA.closed).toBe(true)
        expect(streamB.closed).toBe(true)
      })
    })
  })

  it('surfaces a failed run from the status fallback', async () => {
    refuseNextConnect()
    const client = new OperatorClient({ baseUrl: 'http://localhost:8000', token: 'jwt' })
    mockFetch.mockResolvedValueOnce(queuedResponse('op_456')).mockResolvedValueOnce(
      createMockResponse({
        operation_id: 'op_456',
        status: 'failed',
        error: 'Operator run failed: model timeout',
      })
    )

    await expect(
      client.executeQuery('graph_1', { message: 'burn rate?' }, { pollIntervalMs: 1 })
    ).rejects.toThrow('Operator run failed: model timeout')
  })

  it('carries the writes a failed run already made', async () => {
    refuseNextConnect()
    const client = new OperatorClient({ baseUrl: 'http://localhost:8000', token: 'jwt' })
    const write = { operation: 'create-agent', id: 'agt_1', name: 'Notion Labs' }
    mockFetch.mockResolvedValueOnce(queuedResponse('op_456')).mockResolvedValueOnce(
      createMockResponse({
        operation_id: 'op_456',
        status: 'failed',
        error: 'Operation failed — reference op_456',
        writes: [write],
      })
    )

    const err = await client
      .executeQuery('graph_1', { message: 'add Notion Labs' }, { pollIntervalMs: 1 })
      .catch((e) => e)

    expect(err).toBeInstanceOf(OperatorRunError)
    expect(err.status).toBe('failed')
    expect(err.writes).toEqual([write])
    expect(err.message).toBe('Operation failed — reference op_456')
  })

  it('carries the writes a cancelled run kept', async () => {
    refuseNextConnect()
    const client = new OperatorClient({ baseUrl: 'http://localhost:8000', token: 'jwt' })
    const write = { operation: 'remember', id: 'mem_1' }
    mockFetch.mockResolvedValueOnce(queuedResponse('op_456')).mockResolvedValueOnce(
      createMockResponse({
        operation_id: 'op_456',
        status: 'cancelled',
        result: { content: 'Cancelled', writes: [write] },
      })
    )

    const err = await client
      .executeQuery('graph_1', { message: 'remember this' }, { pollIntervalMs: 1 })
      .catch((e) => e)

    expect(err).toBeInstanceOf(OperatorRunError)
    expect(err.status).toBe('cancelled')
    expect(err.writes).toEqual([write])
  })

  it('carries the writes from a streamed failure', async () => {
    const client = new OperatorClient({ baseUrl: 'http://localhost:8000', token: 'jwt' })
    mockFetch.mockResolvedValueOnce(queuedResponse('op_456'))

    const pending = client.executeQuery('graph_1', { message: 'add Notion Labs' }).catch((e) => e)
    const stream = await net.opened()
    stream.send('operation_error', {
      error: 'Task timed out after 600s',
      error_details: { error_type: 'TimeoutError', writes: [{ id: 'agt_2' }] },
    })

    const err = await pending
    expect(err).toBeInstanceOf(OperatorRunError)
    expect(err.writes).toEqual([{ id: 'agt_2' }])
  })

  it('stops polling on a definitive 4xx from /status', async () => {
    refuseNextConnect()
    const client = new OperatorClient({ baseUrl: 'http://localhost:8000', token: 'jwt' })
    mockFetch
      .mockResolvedValueOnce(queuedResponse('op_456'))
      .mockResolvedValueOnce(
        createMockResponse(
          { detail: 'Operation not found. It may have expired or been cancelled.' },
          { ok: false, status: 404 }
        )
      )

    await expect(
      client.executeQuery('graph_1', { message: 'burn rate?' }, { pollIntervalMs: 1 })
    ).rejects.toThrow(
      /Operator stream failed \(SSE connection failed: HTTP 401 Token expired\); status check failed \(404: Operation not found/
    )
    // Submit + one status call; a 404 is not retried.
    expect(mockFetch).toHaveBeenCalledTimes(2)
  })

  it('rides out a transient status failure', async () => {
    refuseNextConnect()
    const client = new OperatorClient({ baseUrl: 'http://localhost:8000', token: 'jwt' })
    mockFetch
      .mockResolvedValueOnce(queuedResponse('op_456'))
      .mockRejectedValueOnce(new Error('network down'))
      .mockResolvedValueOnce(
        createMockResponse({ operation_id: 'op_456', status: 'completed', result: completedResult })
      )

    const result = await client.executeQuery(
      'graph_1',
      { message: 'burn rate?' },
      { pollIntervalMs: 1 }
    )
    expect(result.content).toBe(completedResult.content)
    expect(mockFetch).toHaveBeenCalledTimes(3)
  })

  it('gives up after repeated status failures', async () => {
    refuseNextConnect()
    const client = new OperatorClient({ baseUrl: 'http://localhost:8000', token: 'jwt' })
    mockFetch.mockResolvedValueOnce(queuedResponse('op_456'))
    const clock = steppingClock(mockFetch, 20_000, () => Promise.reject(new Error('down')))

    const pollErr = await client
      .executeQuery('graph_1', { message: 'burn rate?' }, { pollIntervalMs: 1 })
      .catch((e: unknown) => e)
    expect((pollErr as Error).message).toMatch(/status polling failed \(down\)/)
    // The last poll rejection is preserved as `cause` rather than being
    // flattened into the summary message.
    expect((pollErr as Error).cause).toBeInstanceOf(Error)
    expect(((pollErr as Error).cause as Error).message).toBe('down')
    clock.mockRestore()
    expect(mockFetch).toHaveBeenCalledTimes(4)
  })

  it('passes error_details through on a sync response', async () => {
    const client = new OperatorClient({ baseUrl: 'http://localhost:8000', token: 'jwt' })
    mockFetch.mockResolvedValueOnce(
      createMockResponse({
        content: 'Not enough credits to perform AI analysis',
        operator_used: 'analyst',
        mode_used: 'standard',
        error_details: { code: 'INSUFFICIENT_CREDITS', message: 'Not enough credits' },
      })
    )

    const result = await client.executeQuery('graph_1', { message: 'burn rate?' })
    expect(result.error_details).toEqual({
      code: 'INSUFFICIENT_CREDITS',
      message: 'Not enough credits',
    })
  })
})

describe('OperatorClient refused requests', () => {
  let mockFetch: any
  const client = new OperatorClient({ baseUrl: 'http://localhost:8000', token: 'jwt' })

  beforeEach(() => {
    mockFetch = vi.fn()
    global.fetch = mockFetch
    globalThis.fetch = mockFetch
  })

  it('surfaces a 402 credit refusal with its status and the server message', async () => {
    const detail = {
      code: 'INSUFFICIENT_CREDITS',
      message: 'Not enough credits to perform AI analysis',
      required_credits: 12,
      available_credits: 3,
    }
    mockFetch.mockResolvedValueOnce(createMockResponse({ detail }, { ok: false, status: 402 }))

    const err = await client.executeQuery('graph_1', { message: 'burn rate?' }).catch((e) => e)

    expect(err).toBeInstanceOf(OperatorRequestError)
    expect(err.status).toBe(402)
    expect(err.detail).toEqual(detail)
    expect(err.message).toBe(
      'Operator request failed (402): Not enough credits to perform AI analysis'
    )
  })

  it('surfaces a 403 from a specific operator with the server detail', async () => {
    mockFetch.mockResolvedValueOnce(
      createMockResponse(
        { detail: 'Operator POST operations are currently disabled.' },
        { ok: false, status: 403 }
      )
    )

    await expect(
      client.executeOperator('graph_1', 'analyst', { message: 'burn rate?' })
    ).rejects.toThrow(
      'Operator request failed (403): Operator POST operations are currently disabled.'
    )
  })

  it('flattens a 422 validation detail list', async () => {
    mockFetch.mockResolvedValueOnce(
      createMockResponse(
        { detail: [{ loc: ['body', 'message'], msg: 'Field required', type: 'missing' }] },
        { ok: false, status: 422 }
      )
    )

    await expect(client.executeQuery('graph_1', { message: '' })).rejects.toThrow(
      'Operator request failed (422): Field required'
    )
  })
})

describe('OperatorClient response mode', () => {
  let mockFetch: any
  const client = new OperatorClient({ baseUrl: 'http://localhost:8000', token: 'jwt' })
  const answer = { content: 'Burn is $42k a month', operator_used: 'analyst' }

  beforeEach(() => {
    mockFetch = vi.fn()
    globalThis.fetch = mockFetch
  })

  it('sends mode as the ?mode= query parameter', async () => {
    mockFetch.mockResolvedValueOnce(createMockResponse(answer))
    await client.executeQuery('graph_1', { message: 'burn rate?' }, { mode: 'sync' })
    const req = mockFetch.mock.calls[0][0] as Request
    expect(new URL(req.url).searchParams.get('mode')).toBe('sync')
  })

  it('sends mode on a specific operator too', async () => {
    mockFetch.mockResolvedValueOnce(createMockResponse(answer))
    await client.executeOperator('graph_1', 'analyst', { message: 'burn?' }, { mode: 'async' })
    const req = mockFetch.mock.calls[0][0] as Request
    expect(new URL(req.url).searchParams.get('mode')).toBe('async')
  })

  it('reports a refused request as a RoboSystemsApiError too', async () => {
    mockFetch.mockResolvedValueOnce(
      createMockResponse({ detail: 'Graph not found' }, { ok: false, status: 404 })
    )
    const err = await client.executeQuery('graph_x', { message: 'hi' }).catch((e) => e)
    expect(err).toBeInstanceOf(OperatorRequestError)
    expect(err).toBeInstanceOf(RoboSystemsApiError)
    expect(err.status).toBe(404)
  })
})
