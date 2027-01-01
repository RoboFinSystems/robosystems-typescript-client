import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { installStreamFetch, steppingClock, tick, type StreamFetch } from '../test/sseStream'
import {
  OperationClient,
  OperationOutcomeUnknownError,
  RoboSystemsApiError,
} from './OperationClient'
import { EventType } from './SSEClient'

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

describe('OperationClient', () => {
  let operationClient: OperationClient
  let mockFetch: any
  let net: StreamFetch

  beforeEach(() => {
    operationClient = new OperationClient({
      baseUrl: 'http://localhost:8000',
      headers: { 'X-API-Key': 'test-key' },
    })

    // Mock global fetch: stream connects go to `net`, everything else to mockFetch
    mockFetch = vi.fn()
    net = installStreamFetch(mockFetch)

    // Reset all mocks
    vi.clearAllMocks()
  })

  afterEach(() => {
    // Clean up any active operations
    operationClient.closeAll()
  })

  describe('constructor', () => {
    it('should create an OperationClient with config', () => {
      const client = new OperationClient({
        baseUrl: 'https://api.example.com',
        token: 'test-token',
        maxRetries: 5,
        retryDelay: 2000,
      })

      expect(client).toBeInstanceOf(OperationClient)
    })
  })

  describe('getStatus', () => {
    it('should get operation status', async () => {
      mockFetch.mockResolvedValueOnce(
        createMockResponse({
          operation_id: 'op_123',
          status: 'running',
          progress_percent: 50,
          message: 'Processing...',
        })
      )

      const status = await operationClient.getStatus('op_123')

      expect(status.operation_id).toBe('op_123')
      expect(status.status).toBe('running')
      expect(status.progress_percent).toBe(50)
    })

    it('throws RoboSystemsApiError when the API refuses', async () => {
      mockFetch.mockResolvedValueOnce(
        createMockResponse({ detail: 'Operation not found' }, { ok: false, status: 404 })
      )

      const err = await operationClient.getStatus('op_nonexistent').catch((e) => e)

      expect(err).toBeInstanceOf(RoboSystemsApiError)
      expect(err.status).toBe(404)
      expect(err.detail).toBe('Operation not found')
      expect(err.message).toBe('Get operation status failed: 404 Operation not found')
    })
  })

  describe('cancelOperation', () => {
    it('should cancel an operation', async () => {
      mockFetch.mockResolvedValueOnce(
        createMockResponse({
          operation_id: 'op_123',
          status: 'cancelled',
        })
      )

      await expect(operationClient.cancelOperation('op_123')).resolves.toBeUndefined()
    })

    it('throws RoboSystemsApiError when the API refuses the cancel', async () => {
      mockFetch.mockResolvedValueOnce(
        createMockResponse({ detail: 'Operation not found' }, { ok: false, status: 404 })
      )

      const err = await operationClient.cancelOperation('op_gone').catch((e) => e)

      expect(err).toBeInstanceOf(RoboSystemsApiError)
      expect(err.status).toBe(404)
      expect(err.message).toBe('Cancel operation failed: 404 Operation not found')
    })
  })

  describe('closeAll', () => {
    it('should close all active connections', () => {
      // Create a client
      const client = new OperationClient({
        baseUrl: 'http://localhost:8000',
      })

      // closeAll should complete without error
      expect(() => client.closeAll()).not.toThrow()
    })

    it('should be safe to call closeAll multiple times', () => {
      const client = new OperationClient({
        baseUrl: 'http://localhost:8000',
      })

      client.closeAll()
      expect(() => client.closeAll()).not.toThrow()
    })
  })

  describe('monitorMultiple', () => {
    it('should reject if no operation IDs provided', async () => {
      const results = await operationClient.monitorMultiple([])
      expect(results.size).toBe(0)
    })
  })

  describe('monitorOperation', () => {
    it('should resolve with success on OPERATION_COMPLETED', async () => {
      const resultPromise = operationClient.monitorOperation('op_sse_1')

      const stream = await net.opened()
      stream.send(EventType.OPERATION_COMPLETED, {
        result: { graph_id: 'graph_done' },
        metadata: { took: 5000 },
      })

      const result = await resultPromise

      expect(result.success).toBe(true)
      expect(result.result).toEqual({ graph_id: 'graph_done' })
    })

    it('should resolve with error on OPERATION_ERROR', async () => {
      const resultPromise = operationClient.monitorOperation('op_sse_err')

      const stream = await net.opened()
      stream.send(EventType.OPERATION_ERROR, {
        message: 'Processing failed',
      })

      const result = await resultPromise

      expect(result.success).toBe(false)
      expect(result.error).toBe('Processing failed')
    })

    it('should resolve with cancelled on OPERATION_CANCELLED', async () => {
      const resultPromise = operationClient.monitorOperation('op_sse_cancel')

      const stream = await net.opened()
      stream.send(EventType.OPERATION_CANCELLED, {})

      const result = await resultPromise

      expect(result.success).toBe(false)
      expect(result.error).toBe('Operation cancelled')
    })

    it('should call onProgress callback', async () => {
      const progressUpdates: any[] = []

      const resultPromise = operationClient.monitorOperation('op_progress', {
        onProgress: (p) => progressUpdates.push(p),
      })

      const stream = await net.opened()

      // Send progress then completion
      stream.send(EventType.OPERATION_PROGRESS, {
        message: 'Step 1 of 3',
        progress_percent: 33,
      })

      stream.send(EventType.OPERATION_COMPLETED, {
        result: { done: true },
      })

      await resultPromise

      expect(progressUpdates).toHaveLength(1)
      expect(progressUpdates[0].message).toBe('Step 1 of 3')
      expect(progressUpdates[0].progressPercent).toBe(33)
    })

    it('should timeout after specified duration', async () => {
      const resultPromise = operationClient.monitorOperation('op_timeout', {
        timeout: 100,
      })

      await expect(resultPromise).rejects.toThrow('Operation timeout after 100ms')
    })

    it('settles when cancelOperation() closes the stream', async () => {
      mockFetch.mockResolvedValueOnce(createMockResponse({ status: 'cancelled' }))
      const resultPromise = operationClient.monitorOperation('op_cancel_local')
      await net.opened()

      await operationClient.cancelOperation('op_cancel_local')

      await expect(resultPromise).resolves.toEqual({
        success: false,
        error: 'SSE stream closed before the operation finished',
      })
    })

    it('settles when closeAll() runs', async () => {
      const resultPromise = operationClient.monitorOperation('op_close_all')
      await net.opened()

      operationClient.closeAll()

      await expect(resultPromise).resolves.toMatchObject({ success: false })
    })

    it('follows the operation over status when a reconnect is refused', async () => {
      const client = new OperationClient({ baseUrl: 'http://localhost:8000', retryDelay: 1 })
      const resultPromise = client.monitorOperation('op_reconnect')
      const stream = await net.opened()
      mockFetch.mockResolvedValueOnce(
        createMockResponse({ status: 'completed', result: { graph_id: 'graph_done' } })
      )

      // The reconnect is refused before open (an expired token, say).
      net.answerNext(new Response(JSON.stringify({ detail: 'Token expired' }), { status: 401 }))
      stream.drop()

      await expect(resultPromise).resolves.toEqual({
        success: true,
        result: { graph_id: 'graph_done' },
      })
      expect(net.streams).toHaveLength(1)
      client.closeAll()
    })

    describe('once its stream is lost', () => {
      const lose = async (operationId: string, options = {}) => {
        const pending = operationClient.monitorOperation(operationId, {
          pollIntervalMs: 1,
          ...options,
        })
        pending.catch(() => {})
        const stream = await net.opened()
        stream.send('error', { error: 'Too many concurrent SSE connections (limit: 3)' })
        return pending
      }

      it('polls status until the operation completes', async () => {
        mockFetch
          .mockResolvedValueOnce(createMockResponse({ status: 'running' }))
          .mockResolvedValueOnce(createMockResponse({ status: 'completed', result: { ok: 1 } }))

        await expect(lose('op_lost')).resolves.toEqual({ success: true, result: { ok: 1 } })
        expect(mockFetch).toHaveBeenCalledTimes(2)
      })

      it('reports a failure and a cancel that status confirms', async () => {
        mockFetch.mockResolvedValueOnce(
          createMockResponse({ status: 'failed', error: 'Disk full' })
        )
        await expect(lose('op_f')).resolves.toEqual({ success: false, error: 'Disk full' })

        net.streams.length = 0
        mockFetch.mockResolvedValueOnce(createMockResponse({ status: 'cancelled' }))
        await expect(lose('op_c')).resolves.toMatchObject({
          success: false,
          error: 'Operation cancelled',
        })
      })

      it('follows status when the first connect is refused', async () => {
        net.answerNext(new Response('{}', { status: 403 }))
        mockFetch.mockResolvedValueOnce(
          createMockResponse({ status: 'completed', result: { ok: 1 } })
        )

        await expect(operationClient.monitorOperation('op_refused')).resolves.toEqual({
          success: true,
          result: { ok: 1 },
        })
      })

      it('rejects when status is refused, naming both causes', async () => {
        mockFetch.mockResolvedValueOnce(
          createMockResponse({ detail: 'Operation not found' }, { ok: false, status: 404 })
        )

        const error = await lose('op_gone').catch((e) => e)

        expect(error).toBeInstanceOf(OperationOutcomeUnknownError)
        expect(error.message).toBe(
          'Operation stream failed (Too many concurrent SSE connections (limit: 3)); ' +
            'status check failed (404: Operation not found)'
        )
        expect(mockFetch).toHaveBeenCalledTimes(1)
      })

      it.each([
        [
          'keeps failing',
          () => Promise.reject(new Error('down')),
          /status polling failed \(down\)/,
        ],
        ['carries no status', async () => createMockResponse({}), /the answer carries no status/],
        [
          'times out at a proxy',
          async () => createMockResponse({ detail: 'slow' }, { ok: false, status: 408 }),
          /status polling failed/,
        ],
      ])('rejects once the status check %s for a minute', async (_, answer, message) => {
        const clock = steppingClock(mockFetch, 20_000, answer)

        await expect(lose('op_down')).rejects.toThrow(message)
        expect(mockFetch).toHaveBeenCalledTimes(3)
        clock.mockRestore()
      })

      it('outlasts a network gap shorter than a minute', async () => {
        const clock = steppingClock(mockFetch, 5_000, () => Promise.reject(new Error('down')), 11)
        mockFetch.mockResolvedValue(createMockResponse({ status: 'completed', result: { ok: 1 } }))

        await expect(lose('op_gap')).resolves.toEqual({ success: true, result: { ok: 1 } })
        expect(mockFetch).toHaveBeenCalledTimes(12)
        clock.mockRestore()
      })

      it('starts the minute again after any answer', async () => {
        let call = 0
        // Two gaps of 55 seconds, with one answer between them.
        const clock = steppingClock(
          mockFetch,
          5_000,
          async () => {
            call += 1
            if (call === 12) return createMockResponse({ status: 'running' })
            throw new Error('down')
          },
          23
        )
        mockFetch.mockResolvedValue(createMockResponse({ status: 'completed', result: { ok: 1 } }))

        await expect(lose('op_gaps')).resolves.toEqual({ success: true, result: { ok: 1 } })
        expect(mockFetch).toHaveBeenCalledTimes(24)
        clock.mockRestore()
      })

      it('asks again after one failure that outlasted the minute', async () => {
        // A machine that slept through the call.
        const clock = steppingClock(mockFetch, 600_000, () => Promise.reject(new Error('down')), 1)
        mockFetch.mockResolvedValue(createMockResponse({ status: 'completed', result: { ok: 1 } }))

        await expect(lose('op_slept')).resolves.toEqual({ success: true, result: { ok: 1 } })
        clock.mockRestore()
      })

      it('keeps the timeout while the status check is failing', async () => {
        mockFetch.mockRejectedValue(new Error('down'))

        await expect(lose('op_down', { timeout: 250 })).rejects.toThrow(
          'Operation timeout after 250ms'
        )
        expect(mockFetch).toHaveBeenCalled()
      })

      it('settles at once on closeAll() while the status check is failing', async () => {
        mockFetch.mockRejectedValue(new Error('down'))
        const pending = lose('op_down')
        await vi.waitFor(() => expect(mockFetch.mock.calls.length).toBeGreaterThan(4))

        operationClient.closeAll()

        await expect(pending).resolves.toMatchObject({ success: false })
        const calls = mockFetch.mock.calls.length
        await tick(20)
        expect(mockFetch).toHaveBeenCalledTimes(calls)
      })

      it('rejects rather than polling an operation paused for input', async () => {
        mockFetch.mockResolvedValue(createMockResponse({ status: 'awaiting_input' }))

        await expect(lose('op_paused')).rejects.toThrow('the operation is awaiting input')
        expect(mockFetch).toHaveBeenCalledTimes(1)
      })

      it('keeps the timeout over the whole wait, even while a status call hangs', async () => {
        mockFetch.mockImplementation(() => new Promise(() => {}))

        await expect(lose('op_slow', { timeout: 250 })).rejects.toThrow(
          'Operation timeout after 250ms'
        )
        expect(mockFetch).toHaveBeenCalled()
      })

      it.each([
        ['cancelOperation()', () => operationClient.cancelOperation('op_local')],
        ['closeAll()', () => operationClient.closeAll()],
      ])('settles at once on %s while a status call hangs', async (_, stop) => {
        mockFetch.mockImplementationOnce(() => new Promise(() => {}))
        const pending = lose('op_local')
        await vi.waitFor(() => expect(mockFetch).toHaveBeenCalledTimes(1))
        mockFetch.mockResolvedValueOnce(createMockResponse({ status: 'cancelled' }))

        await stop()

        await expect(pending).resolves.toEqual({
          success: false,
          error: 'SSE stream closed before the operation finished',
        })
      })

      it("keeps the other operations' results when one outcome is unknown", async () => {
        const pending = operationClient.monitorMultiple(['op_a', 'op_b'])
        const second = await net.opened(2)
        mockFetch.mockResolvedValueOnce(
          createMockResponse({ detail: 'Operation not found' }, { ok: false, status: 404 })
        )
        net.streams[0].send('error', { error: 'stream failed' })
        second.send(EventType.OPERATION_COMPLETED, { result: { ok: 1 } })

        const results = await pending
        expect(results.get('op_a')).toMatchObject({ success: false })
        expect(results.get('op_a')?.error).toContain('status check failed')
        expect(results.get('op_b')).toMatchObject({ success: true, result: { ok: 1 } })
      })
    })
  })

  describe('waitForOperation', () => {
    it('should return result on success', async () => {
      const resultPromise = operationClient.waitForOperation('op_wait')

      const stream = await net.opened()
      stream.send(EventType.OPERATION_COMPLETED, {
        result: { data: 'done' },
      })

      const result = await resultPromise

      expect(result).toEqual({ data: 'done' })
    })

    it('should throw on failure', async () => {
      const resultPromise = operationClient.waitForOperation('op_wait_fail')

      const stream = await net.opened()
      stream.send(EventType.OPERATION_ERROR, {
        message: 'Server error',
      })

      await expect(resultPromise).rejects.toThrow('Server error')
    })

    it('should timeout with specified duration', async () => {
      await expect(operationClient.waitForOperation('op_wait_timeout', 100)).rejects.toThrow(
        'Operation timeout'
      )
    })
  })

  describe('configuration', () => {
    it('should accept JWT token in config', () => {
      const client = new OperationClient({
        baseUrl: 'http://localhost:8000',
        token: 'eyJhbGc.eyJzdWI.SflKxw',
      })

      expect(client).toBeInstanceOf(OperationClient)
    })

    it('should accept credentials option', () => {
      const client = new OperationClient({
        baseUrl: 'http://localhost:8000',
        credentials: 'include',
      })

      expect(client).toBeInstanceOf(OperationClient)
    })

    it('should accept custom headers', () => {
      const client = new OperationClient({
        baseUrl: 'http://localhost:8000',
        headers: {
          'X-Custom-Header': 'test-value',
          'X-API-Key': 'my-key',
        },
      })

      expect(client).toBeInstanceOf(OperationClient)
    })

    it('should accept retry configuration', () => {
      const client = new OperationClient({
        baseUrl: 'http://localhost:8000',
        maxRetries: 10,
        retryDelay: 5000,
      })

      expect(client).toBeInstanceOf(OperationClient)
    })
  })
})
