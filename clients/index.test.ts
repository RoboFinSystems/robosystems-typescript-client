import { beforeEach, describe, expect, it, vi } from 'vitest'
import { client } from '../sdk/client.gen'
import { RoboSystemsClients } from './index'

// Mock the SDK client. `setConfig` is part of the real surface — the
// constructor installs the retrying `fetch` through it, since the
// generated ops share this module-level client and take no per-call
// transport.
vi.mock('../sdk/client.gen', () => ({
  client: {
    getConfig: vi.fn(() => ({
      baseUrl: 'http://mock-sdk.com',
      headers: {},
    })),
    setConfig: vi.fn(),
  },
}))

describe('RoboSystemsClients', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  describe('constructor', () => {
    it('should create instance with default config', () => {
      const ext = new RoboSystemsClients()

      expect(ext).toBeDefined()
      expect(ext.query).toBeDefined()
      expect(ext.operations).toBeDefined()
      expect(ext.ledger).toBeDefined()
      expect(ext.reports).toBeDefined()
      expect(typeof ext.query.executeQuery).toBe('function')
      expect(typeof ext.operations.monitorOperation).toBe('function')
    })

    it('should create instance with custom baseUrl', () => {
      const ext = new RoboSystemsClients({
        baseUrl: 'https://custom-api.com',
      })

      expect(ext.query).toBeDefined()
      expect(ext.operations).toBeDefined()
    })

    it('should create instance with JWT token', () => {
      const ext = new RoboSystemsClients({
        token: 'eyJhbGc.eyJzdWI.SflKxw',
      })

      expect(ext.query).toBeDefined()
      expect(typeof ext.query.query).toBe('function')
    })

    it('should create instance with credentials option', () => {
      const ext = new RoboSystemsClients({
        credentials: 'omit',
      })

      expect(ext.query).toBeDefined()
      expect(ext.operations).toBeDefined()
    })

    it('should create instance with custom headers', () => {
      const ext = new RoboSystemsClients({
        headers: {
          'X-Custom-Header': 'test-value',
        },
      })

      expect(ext.query).toBeDefined()
    })

    it('should create instance with retry config', () => {
      const ext = new RoboSystemsClients({
        maxRetries: 10,
        retryDelay: 5000,
      })

      expect(ext.operations).toBeDefined()
      expect(typeof ext.operations.monitorOperation).toBe('function')
    })

    it('should merge config with SDK client config', () => {
      const ext = new RoboSystemsClients({
        token: 'custom-token',
      })

      expect(ext.query).toBeDefined()
      expect(ext.operations).toBeDefined()
    })

    it('should initialize all five client types', () => {
      const ext = new RoboSystemsClients()

      // Verify each client has its signature methods
      expect(typeof ext.query.executeQuery).toBe('function')
      expect(typeof ext.query.query).toBe('function')
      expect(typeof ext.operator.executeQuery).toBe('function')
      expect(typeof ext.operations.monitorOperation).toBe('function')
      expect(typeof ext.operations.closeAll).toBe('function')
      expect(typeof ext.ledger.listAccounts).toBe('function')
      expect(typeof ext.ledger.getTrialBalance).toBe('function')
      expect(typeof ext.reports.createReport).toBe('function')
      expect(typeof ext.reports.getStatement).toBe('function')
    })

    it('should default credentials to include', () => {
      const ext = new RoboSystemsClients()

      // Access private config via casting
      const config = (ext as any).config
      expect(config.credentials).toBe('include')
    })

    it('should default maxRetries to 5 and retryDelay to 1000', () => {
      const ext = new RoboSystemsClients()

      const config = (ext as any).config
      expect(config.maxRetries).toBe(5)
      expect(config.retryDelay).toBe(1000)
    })

    it('keeps an explicit maxRetries/retryDelay of 0 instead of the defaults', () => {
      const ext = new RoboSystemsClients({ maxRetries: 0, retryDelay: 0 })

      const config = (ext as any).config
      expect(config.maxRetries).toBe(0)
      expect(config.retryDelay).toBe(0)
      expect((ext.ledger as any).config.maxRetries).toBe(0)
      expect((ext.createSSEClient() as any).config.maxRetries).toBe(0)
    })

    it('should fall back to SDK client baseUrl or default', () => {
      const ext = new RoboSystemsClients()

      const config = (ext as any).config
      // Should use SDK baseUrl or localhost default
      expect(typeof config.baseUrl).toBe('string')
      expect(config.baseUrl.length).toBeGreaterThan(0)
    })

    it('should prefer explicit baseUrl over SDK client', () => {
      const ext = new RoboSystemsClients({
        baseUrl: 'https://explicit.com',
      })

      const config = (ext as any).config
      expect(config.baseUrl).toBe('https://explicit.com')
    })
  })

  describe('createSSEClient', () => {
    it('should create a new SSEClient instance', () => {
      const ext = new RoboSystemsClients()
      const sseClient = ext.createSSEClient()

      expect(sseClient).toBeDefined()
      expect(typeof sseClient.connect).toBe('function')
      expect(typeof sseClient.close).toBe('function')
      expect(typeof sseClient.on).toBe('function')
      expect(typeof sseClient.off).toBe('function')
    })

    it('should create SSEClient with config', () => {
      const ext = new RoboSystemsClients({
        baseUrl: 'https://custom-api.com',
        token: 'test-token',
      })
      const sseClient = ext.createSSEClient()

      expect(sseClient).toBeDefined()
      expect(typeof sseClient.connect).toBe('function')
    })

    it('should create independent SSEClient instances each time', () => {
      const ext = new RoboSystemsClients()
      const client1 = ext.createSSEClient()
      const client2 = ext.createSSEClient()

      expect(client1).not.toBe(client2)
    })
  })

  describe('monitorOperation', () => {
    it('should delegate to operations.monitorOperation', async () => {
      const ext = new RoboSystemsClients()

      const monitorSpy = vi.spyOn(ext.operations, 'monitorOperation').mockResolvedValue({
        success: true,
        result: { data: 'test' },
      })

      const result = await ext.monitorOperation('op_123')

      expect(monitorSpy).toHaveBeenCalledWith('op_123', { onProgress: undefined })
      expect(result).toEqual({
        success: true,
        result: { data: 'test' },
      })
    })

    it('should pass progress callback through', async () => {
      const ext = new RoboSystemsClients()

      const monitorSpy = vi.spyOn(ext.operations, 'monitorOperation').mockResolvedValue({
        success: true,
      })

      const progressCallback = vi.fn()
      await ext.monitorOperation('op_123', progressCallback)

      expect(monitorSpy).toHaveBeenCalledWith('op_123', { onProgress: progressCallback })
    })

    it('should propagate errors from operations client', async () => {
      const ext = new RoboSystemsClients()

      vi.spyOn(ext.operations, 'monitorOperation').mockRejectedValue(new Error('Operation timeout'))

      await expect(ext.monitorOperation('op_bad')).rejects.toThrow('Operation timeout')
    })
  })

  describe('close', () => {
    it('should close all three closeable clients', () => {
      const ext = new RoboSystemsClients()

      const queryCloseSpy = vi.spyOn(ext.query, 'close')
      const operatorCloseSpy = vi.spyOn(ext.operator, 'close')
      const operationsCloseSpy = vi.spyOn(ext.operations, 'closeAll')

      ext.close()

      expect(queryCloseSpy).toHaveBeenCalled()
      expect(operatorCloseSpy).toHaveBeenCalled()
      expect(operationsCloseSpy).toHaveBeenCalled()
    })

    it('should not throw when called multiple times', () => {
      const ext = new RoboSystemsClients()

      expect(() => {
        ext.close()
        ext.close()
      }).not.toThrow()
    })
  })

  describe('full config integration', () => {
    it('should properly configure all clients with full config', () => {
      const fullConfig = {
        baseUrl: 'https://api.production.com',
        credentials: 'include' as const,
        token: 'jwt-token-123',
        headers: {
          'X-API-Key': 'key-123',
          'X-Custom': 'value',
        },
        maxRetries: 7,
        retryDelay: 3000,
      }

      const ext = new RoboSystemsClients(fullConfig)

      expect(ext.query).toBeDefined()
      expect(ext.operations).toBeDefined()
      expect(ext.ledger).toBeDefined()
      expect(ext.reports).toBeDefined()
      expect(ext.operator).toBeDefined()
      expect(typeof ext.query.executeQuery).toBe('function')
      expect(typeof ext.operations.monitorOperation).toBe('function')
    })

    it('should use SDK client baseUrl when no baseUrl provided', () => {
      const ext = new RoboSystemsClients({})

      expect(ext.query).toBeDefined()
      expect(ext.operations).toBeDefined()
    })
  })
})

describe('clients singleton', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    // Reset the lazy singleton between tests
    vi.resetModules()
  })

  it('should export clients object with getter properties', async () => {
    const { clients } = await import('./index')

    expect(clients).toBeDefined()
    expect(typeof clients.monitorOperation).toBe('function')
    expect(typeof clients.createSSEClient).toBe('function')
    expect(typeof clients.close).toBe('function')
  })

  it('should lazily create clients on first access', async () => {
    const { clients } = await import('./index')

    const query = clients.query
    expect(query).toBeDefined()
    expect(typeof query.executeQuery).toBe('function')
  })

  it('should return same instance on repeated access', async () => {
    const { clients } = await import('./index')

    const query1 = clients.query
    const query2 = clients.query
    expect(query1).toBe(query2)
  })

  it('should expose all five client getters', async () => {
    const { clients } = await import('./index')

    expect(typeof clients.query.executeQuery).toBe('function')
    expect(typeof clients.operator.executeQuery).toBe('function')
    expect(typeof clients.operations.monitorOperation).toBe('function')
    expect(typeof clients.ledger.listAccounts).toBe('function')
    expect(typeof clients.reports.createReport).toBe('function')
  })

  it('should create SSEClient from singleton', async () => {
    const { clients } = await import('./index')

    const sseClient = clients.createSSEClient()
    expect(typeof sseClient.connect).toBe('function')
    expect(typeof sseClient.close).toBe('function')
  })

  it('should close without error', async () => {
    const { clients } = await import('./index')

    // Access to initialize
    void clients.query
    expect(() => clients.close()).not.toThrow()
  })
})

describe('convenience functions', () => {
  let mockFetch: any

  beforeEach(async () => {
    vi.clearAllMocks()
    vi.resetModules()
    mockFetch = vi.fn()
    global.fetch = mockFetch
    globalThis.fetch = mockFetch
  })

  it('should export executeQuery function', async () => {
    const { executeQuery } = await import('./index')
    expect(typeof executeQuery).toBe('function')
  })

  it('should export streamQuery function', async () => {
    const { streamQuery } = await import('./index')
    expect(typeof streamQuery).toBe('function')
  })

  it('should export operatorQuery function', async () => {
    const { operatorQuery } = await import('./index')
    expect(typeof operatorQuery).toBe('function')
  })

  it('should export monitorOperation function', async () => {
    const mod = await import('./index')
    expect(typeof mod.monitorOperation).toBe('function')
  })
})

describe('re-exports', () => {
  it('should re-export all client classes', async () => {
    const mod = await import('./index')

    // Verify these are constructor functions (classes)
    expect(typeof mod.QueryClient).toBe('function')
    expect(typeof mod.OperatorClient).toBe('function')
    expect(typeof mod.OperationClient).toBe('function')
    expect(typeof mod.SSEClient).toBe('function')
    expect(typeof mod.LedgerClient).toBe('function')

    // Verify they can be instantiated
    const q = new mod.QueryClient({ baseUrl: 'http://test.com' })
    expect(typeof q.executeQuery).toBe('function')
  })

  it('should re-export config functions', async () => {
    const mod = await import('./index')

    expect(typeof mod.setSDKClientConfig).toBe('function')
    expect(typeof mod.getSDKClientConfig).toBe('function')
    expect(typeof mod.resetSDKClientConfig).toBe('function')
    expect(typeof mod.extractJWTFromHeader).toBe('function')
    expect(typeof mod.isValidJWT).toBe('function')
    expect(typeof mod.configureWithJWT).toBe('function')
    expect(typeof mod.getEnvironmentConfig).toBe('function')
  })

  it('should re-export React hooks', async () => {
    const mod = await import('./index')

    expect(typeof mod.useQuery).toBe('function')
    expect(typeof mod.useStreamingQuery).toBe('function')
    expect(typeof mod.useOperation).toBe('function')
    expect(typeof mod.useMultipleOperations).toBe('function')
    expect(typeof mod.useSDKClients).toBe('function')
  })

  it('should re-export error classes', async () => {
    const mod = await import('./index')

    expect(typeof mod.QueuedQueryError).toBe('function')
    expect(typeof mod.QueuedOperatorError).toBe('function')
    expect(typeof mod.OperatorRunError).toBe('function')
  })

  it('should re-export EventType enum', async () => {
    const mod = await import('./index')

    expect(mod.EventType).toBeDefined()
    expect(mod.EventType.OPERATION_COMPLETED).toBeDefined()
    expect(mod.EventType.OPERATION_ERROR).toBeDefined()
    expect(mod.EventType.OPERATION_PROGRESS).toBeDefined()
  })
})

describe('tokenProvider threading', () => {
  it('reaches every client that opens an SSE stream', () => {
    const tokenProvider = () => 'fresh-jwt'
    const ext = new RoboSystemsClients({ baseUrl: 'https://api.test', tokenProvider })

    // The stream endpoint authenticates the JWT from the URL, so the
    // SSE-backed clients need the rotating credential just as much as the
    // GraphQL facades do — a captured static token dies on the first refresh.
    expect((ext.operator as any).config.tokenProvider).toBe(tokenProvider)
    expect((ext.operations as any).config.tokenProvider).toBe(tokenProvider)
    expect((ext.query as any).config.tokenProvider).toBe(tokenProvider)
    expect((ext.createSSEClient() as any).config.tokenProvider).toBe(tokenProvider)
  })
})

describe('header threading', () => {
  it('reaches every client that makes a request', () => {
    const headers = { 'X-API-Key': 'rfs-test' }
    const ext = new RoboSystemsClients({ baseUrl: 'https://api.test', headers })

    for (const name of [
      'query',
      'operator',
      'operations',
      'ledger',
      'investor',
      'library',
    ] as const) {
      expect((ext[name] as any).config.headers, name).toEqual(headers)
    }
    expect((ext.createSSEClient() as any).config.headers).toEqual(headers)
  })
})

describe('rate-limit retry threading', () => {
  const mockClient = client as unknown as {
    getConfig: ReturnType<typeof vi.fn>
    setConfig: ReturnType<typeof vi.fn>
  }

  beforeEach(() => {
    mockClient.getConfig.mockReturnValue({ baseUrl: 'http://mock-sdk.com', headers: {} })
  })

  it('installs a retrying fetch on the shared generated client', () => {
    // Facade REST calls go through the generated ops, which share the
    // module-level client and take no per-call transport — its `fetch` is
    // the only interception point.
    new RoboSystemsClients({ baseUrl: 'https://api.test' })

    expect(mockClient.setConfig).toHaveBeenCalledTimes(1)
    expect(typeof mockClient.setConfig.mock.calls[0][0].fetch).toBe('function')
  })

  it('never overrides a fetch the caller already supplied', () => {
    const appFetch = vi.fn()
    mockClient.getConfig.mockReturnValue({
      baseUrl: 'http://mock-sdk.com',
      headers: {},
      fetch: appFetch,
    })

    new RoboSystemsClients({ baseUrl: 'https://api.test' })

    expect(mockClient.setConfig).not.toHaveBeenCalled()
  })

  it('threads the retry budget to the GraphQL facades', () => {
    const ext = new RoboSystemsClients({
      baseUrl: 'https://api.test',
      maxRetries: 2,
      retryDelay: 250,
    })

    for (const facade of [ext.ledger, ext.investor, ext.library]) {
      expect((facade as any).config.maxRetries).toBe(2)
      expect((facade as any).config.retryDelay).toBe(250)
    }
  })
})
