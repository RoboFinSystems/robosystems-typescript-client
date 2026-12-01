import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { client } from '../sdk/client.gen'
import { resetSDKClientConfig, setSDKClientConfig } from './config'
import { createGraphQLClient, DEFAULT_GRAPHQL_TIMEOUT_MS } from './graphql/client'
import { RoboSystemsClients } from './index'
import { LedgerClient } from './LedgerClient'
import { OperationClient } from './OperationClient'
import { OperatorClient } from './OperatorClient'
import { QueryClient } from './QueryClient'
import { restCallOptions } from './rest'

// The apps configure the module-level generated client once —
// `client.setConfig({ baseUrl })` plus a request interceptor that adds the
// session's Bearer token — and reach the facades through
// `RoboSystemsClients`, with `setSDKClientConfig({ tokenProvider })` for the
// credential. Facade writes now carry their own per-call options; this
// suite pins that the apps' setup behaves exactly as before.

function envelope(result: unknown) {
  return new Response(
    JSON.stringify({
      operation: 'update-entity',
      operationId: 'op_1',
      status: 'completed',
      result,
    }),
    { status: 200, headers: { 'content-type': 'application/json' } }
  )
}

describe('facade writes under an app-configured generated client', () => {
  let mockFetch: ReturnType<typeof vi.fn>
  let interceptor: number

  beforeEach(() => {
    mockFetch = vi.fn()
    globalThis.fetch = mockFetch as unknown as typeof fetch
    client.setConfig({
      baseUrl: 'https://api.app.example',
      credentials: 'include',
      headers: { 'X-App-Source': 'roboledger' },
    })
    interceptor = client.interceptors.request.use(async (request) => {
      request.headers.set('Authorization', 'Bearer interceptor-jwt')
      return request
    })
    setSDKClientConfig({ tokenProvider: async () => 'session-jwt' })
  })

  afterEach(() => {
    client.interceptors.request.eject(interceptor)
    client.setConfig({
      baseUrl: 'http://localhost:8000',
      fetch: undefined,
      headers: { 'X-App-Source': null },
    })
    resetSDKClientConfig()
  })

  it('reaches the app-configured server with the session credential', async () => {
    const clients = new RoboSystemsClients()
    mockFetch.mockResolvedValueOnce(envelope({ id: 'ent_1', name: 'ACME' }))

    await clients.ledger.updateEntity('kg_1', { name: 'ACME' })

    const req = mockFetch.mock.calls[0][0] as Request
    expect(req.url).toBe(
      'https://api.app.example/extensions/roboledger/kg_1/operations/update-entity'
    )
    // The shared client's interceptors run after the per-call options, so
    // the app's own credential still has the last word; its headers apply too.
    expect(req.headers.get('Authorization')).toBe('Bearer interceptor-jwt')
    expect(req.headers.get('X-App-Source')).toBe('roboledger')
    expect(req.credentials).toBe('include')
  })

  it("keeps the shared client's credential when the facade has none", async () => {
    resetSDKClientConfig()
    client.interceptors.request.eject(interceptor)
    client.setConfig({ headers: { 'X-API-Key': 'rfs_global' } })
    const clients = new RoboSystemsClients()
    mockFetch.mockResolvedValueOnce(envelope({ id: 'ent_1', name: 'ACME' }))

    await clients.ledger.updateEntity('kg_1', { name: 'ACME' })

    const req = mockFetch.mock.calls[0][0] as Request
    expect(req.headers.get('X-API-Key')).toBe('rfs_global')
    expect(req.headers.get('Authorization')).toBeNull()
    client.setConfig({ headers: { 'X-API-Key': null } })
  })

  it("routes the write through the shared client's fetch", async () => {
    const appFetch = vi.fn(async () => envelope({ id: 'ent_1', name: 'ACME' }))
    client.setConfig({ fetch: appFetch as unknown as typeof fetch })
    const clients = new RoboSystemsClients()

    await clients.ledger.updateEntity('kg_1', { name: 'ACME' })

    expect(appFetch).toHaveBeenCalledTimes(1)
    expect(mockFetch).not.toHaveBeenCalled()
  })
})

describe('standalone facades reach their own server', () => {
  // An integrator outside the apps builds a facade with its own baseUrl and
  // API key, and never touches the module-level generated client.
  let mockFetch: ReturnType<typeof vi.fn>
  const config = { baseUrl: 'https://api.integrator.example', token: 'rfs_integrator_key' }

  function json(body: unknown) {
    return new Response(JSON.stringify(body), {
      status: 200,
      headers: { 'content-type': 'application/json' },
    })
  }

  function sent(): Request {
    return mockFetch.mock.calls[0][0] as Request
  }

  beforeEach(() => {
    mockFetch = vi.fn()
    globalThis.fetch = mockFetch as unknown as typeof fetch
  })

  it('sends a Cypher query to the facade server with its API key', async () => {
    mockFetch.mockResolvedValueOnce(json({ data: [], columns: [] }))

    await new QueryClient(config).executeQuery('kg_1', { query: 'RETURN 1' }, { mode: 'sync' })

    expect(new URL(sent().url).origin).toBe('https://api.integrator.example')
    expect(sent().headers.get('X-API-Key')).toBe('rfs_integrator_key')
  })

  it('sends an operator run to the facade server with its API key', async () => {
    mockFetch.mockResolvedValueOnce(
      json({ content: 'done', operator_used: 'financial', mode_used: 'standard' })
    )

    await new OperatorClient(config).executeQuery('kg_1', { message: 'hi' })

    expect(new URL(sent().url).origin).toBe('https://api.integrator.example')
    expect(sent().headers.get('X-API-Key')).toBe('rfs_integrator_key')
  })

  it('reads operation status from the facade server with its API key', async () => {
    mockFetch.mockResolvedValueOnce(json({ operation_id: 'op_1', status: 'running' }))
    const operations = new OperationClient(config)

    try {
      await operations.getStatus('op_1')
    } finally {
      operations.closeAll()
    }

    expect(new URL(sent().url).origin).toBe('https://api.integrator.example')
    expect(sent().headers.get('X-API-Key')).toBe('rfs_integrator_key')
  })
})

describe('one credential per request', () => {
  // A facade configured with a static API key in `headers` and a
  // tokenProvider handing out JWTs: the resolved JWT is the one sent.
  const config = {
    baseUrl: 'https://api.integrator.example',
    headers: { 'x-api-key': 'rfs_static', 'X-Trace': '1' },
    tokenProvider: async () => 'eyJ.session',
  }

  it('REST calls carry only the resolved credential', async () => {
    const { headers } = await restCallOptions(config)

    expect(headers).toEqual({ 'X-Trace': '1', Authorization: 'Bearer eyJ.session' })
  })

  it('GraphQL reads carry only the resolved credential', async () => {
    const mockFetch = vi.fn().mockResolvedValue(
      new Response(JSON.stringify({ data: { __typename: 'Query' } }), {
        status: 200,
        headers: { 'content-type': 'application/json' },
      })
    )
    globalThis.fetch = mockFetch as unknown as typeof fetch

    await createGraphQLClient(config, 'kg_1').request('{ __typename }')

    const init = mockFetch.mock.calls[0][1] as RequestInit
    const sent = new Headers(init.headers)
    expect(sent.get('Authorization')).toBe('Bearer eyJ.session')
    expect(sent.has('X-API-Key')).toBe(false)
    expect(sent.get('X-Trace')).toBe('1')
  })
})

describe('every facade REST call has a deadline', () => {
  // A server that accepts the request and never answers: only the request's
  // own signal can end the wait.
  let mockFetch: ReturnType<typeof vi.fn>

  function hang(input: Request | string, init?: RequestInit): Promise<Response> {
    const signal = init?.signal ?? (input as Request).signal
    return new Promise((_resolve, reject) => {
      signal?.addEventListener('abort', () => reject(signal.reason), { once: true })
    })
  }

  async function settlesWithin(call: Promise<unknown>, ms: number): Promise<boolean> {
    const settled = call.then(
      () => true,
      () => true
    )
    const pending = new Promise<boolean>((resolve) => setTimeout(() => resolve(false), ms))
    return Promise.race([settled, pending])
  }

  beforeEach(() => {
    mockFetch = vi.fn(hang)
    globalThis.fetch = mockFetch as unknown as typeof fetch
  })

  afterEach(() => {
    client.setConfig({ fetch: undefined })
    vi.restoreAllMocks()
  })

  it('ends a stalled write at the configured timeout, without replaying it', async () => {
    const clients = new RoboSystemsClients({ baseUrl: 'https://api.example', timeout: 50 })

    const write = clients.ledger.updateEntity('kg_1', { name: 'ACME' })

    expect(await settlesWithin(write, 1000)).toBe(true)
    expect(mockFetch).toHaveBeenCalledTimes(1)
  })

  it.each([
    [
      'a Cypher query',
      (c: RoboSystemsClients) =>
        c.query.executeQuery('kg_1', { query: 'RETURN 1' }, { mode: 'sync' }),
    ],
    ['an operator run', (c: RoboSystemsClients) => c.operator.query('kg_1', 'hi')],
    ['an operation status read', (c: RoboSystemsClients) => c.operations.getStatus('op_1')],
  ])('ends %s at the configured timeout', async (_label, call) => {
    const clients = new RoboSystemsClients({ baseUrl: 'https://api.example', timeout: 50 })

    try {
      expect(await settlesWithin(call(clients), 1000)).toBe(true)
    } finally {
      clients.close()
    }
  })

  it('gives a standalone facade the same deadline', async () => {
    const ledger = new LedgerClient({ baseUrl: 'https://api.example', timeout: 50 })

    expect(await settlesWithin(ledger.updateEntity('kg_1', { name: 'ACME' }), 1000)).toBe(true)
  })

  it('defaults to the GraphQL timeout', async () => {
    const timeout = vi.spyOn(AbortSignal, 'timeout')

    await restCallOptions({ baseUrl: 'https://api.example' })

    expect(timeout).toHaveBeenCalledWith(DEFAULT_GRAPHQL_TIMEOUT_MS)
    expect(DEFAULT_GRAPHQL_TIMEOUT_MS).toBe(60_000)
  })

  it("composes the deadline with the caller's own signal", async () => {
    const caller = new AbortController()
    const { signal } = await restCallOptions(
      { baseUrl: 'https://api.example', timeout: 60_000 },
      { signal: caller.signal }
    )

    caller.abort(new Error('caller stopped'))

    expect(signal?.aborted).toBe(true)
    expect(signal?.reason).toEqual(new Error('caller stopped'))
  })
})

describe('429 replay on facade writes', () => {
  let mockFetch: ReturnType<typeof vi.fn>

  function rateLimited() {
    return new Response(JSON.stringify({ detail: 'Rate limit exceeded' }), {
      status: 429,
      headers: { 'content-type': 'application/json', 'retry-after': '0' },
    })
  }

  beforeEach(() => {
    mockFetch = vi.fn()
    globalThis.fetch = mockFetch as unknown as typeof fetch
  })

  afterEach(() => {
    client.setConfig({ fetch: undefined })
  })

  it('replays a 429 on a standalone facade', async () => {
    mockFetch
      .mockResolvedValueOnce(rateLimited())
      .mockResolvedValueOnce(envelope({ id: 'ent_1', name: 'ACME' }))
    const ledger = new LedgerClient({ baseUrl: 'https://api.example', token: 'rfs_key' })

    const entity = await ledger.updateEntity('kg_1', { name: 'ACME' })

    expect(entity.name).toBe('ACME')
    expect(mockFetch).toHaveBeenCalledTimes(2)
  })

  it("honours a standalone facade's maxRetries: 0", async () => {
    mockFetch.mockResolvedValueOnce(rateLimited())
    const ledger = new LedgerClient({ baseUrl: 'https://api.example', maxRetries: 0 })

    await expect(ledger.updateEntity('kg_1', { name: 'ACME' })).rejects.toThrow(
      'Update entity failed: 429 Rate limit exceeded'
    )
    expect(mockFetch).toHaveBeenCalledTimes(1)
  })

  it('replays once, not twice over, under RoboSystemsClients', async () => {
    mockFetch.mockImplementation(async () => rateLimited())
    const clients = new RoboSystemsClients({ baseUrl: 'https://api.example', maxRetries: 1 })

    await expect(clients.ledger.updateEntity('kg_1', { name: 'ACME' })).rejects.toThrow(/429/)
    // One send plus the one replay `maxRetries: 1` allows.
    expect(mockFetch).toHaveBeenCalledTimes(2)
  })
})
