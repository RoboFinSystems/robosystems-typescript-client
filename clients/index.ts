/**
 * RoboSystems SDK Clients
 * High-level clients with SSE support for the RoboSystems API
 */

import { client } from '../sdk/client.gen'
import { extractTokenFromSDKClient, getSDKClientConfig } from './config'
import type { TokenProvider } from './graphql/client'
import { InvestorClient } from './InvestorClient'
import { LedgerClient } from './LedgerClient'
import { LibraryClient } from './LibraryClient'
import { OperationClient } from './OperationClient'
import { OperatorClient } from './OperatorClient'
import { QueryClient } from './QueryClient'
import { createRetryingFetch, DEFAULT_MAX_RETRIES, DEFAULT_RETRY_DELAY_MS } from './retry'
import { SSEClient } from './SSEClient'

// Re-export the `TokenProvider` type so consumers who want to type
// their own callback (`const provider: TokenProvider = () => …`) can
// pull it from the package root instead of reaching into the
// internal `./graphql/client` module path.
export type { TokenProvider } from './graphql/client'

// Structured GraphQL error thrown by facade reads (LedgerClient /
// InvestorClient / LibraryClient), plus the default request timeout, which
// applies to the facades' GraphQL reads and REST calls alike.
export { DEFAULT_GRAPHQL_TIMEOUT_MS, GraphQLError } from './graphql/client'

// Thrown by every facade REST call that fails: writes, Cypher queries,
// operation status and cancel. `OperatorRequestError` extends it.
export { RoboSystemsApiError } from './rest'

// A `fetch` that replays rate-limited (429) requests. The facade
// clients install it themselves; export it so callers reaching for the
// raw generated SDK can opt in with
// `client.setConfig({ fetch: createRetryingFetch() })`.
export {
  createRetryingFetch,
  DEFAULT_MAX_RETRIES,
  DEFAULT_RETRY_DELAY_MS,
  MAX_BACKOFF_MS,
  type RetryOptions,
} from './retry'

export interface RoboSystemsClientConfig {
  baseUrl?: string
  credentials?: 'include' | 'same-origin' | 'omit'
  /**
   * Static credential captured at construction time. Fine for
   * long-lived API keys; use `tokenProvider` instead when the JWT
   * can rotate (browser login flows).
   */
  token?: string
  /**
   * Dynamic credential callback invoked on every GraphQL request, every
   * facade REST write, and every SSE connect. When set, JWT refreshes are picked up
   * automatically — no need to rebuild or clear cached clients after a
   * refresh. Browser sessions need this: the backend revokes the previous
   * JWT on each refresh, so a static `token` captured at construction
   * stops opening progress streams the moment the session rotates.
   */
  tokenProvider?: TokenProvider
  headers?: Record<string, string>
  maxRetries?: number
  retryDelay?: number
  /**
   * Request timeout in milliseconds for every GraphQL read and every REST
   * call the facades make (writes, Cypher queries, operator runs, operation
   * status). Defaults to `DEFAULT_GRAPHQL_TIMEOUT_MS` (60s) when omitted.
   */
  timeout?: number
}

// Properly typed configuration interface
interface ResolvedConfig {
  baseUrl: string
  credentials: 'include' | 'same-origin' | 'omit'
  token?: string
  tokenProvider?: TokenProvider
  headers?: Record<string, string>
  maxRetries: number
  retryDelay: number
  timeout?: number
}

export class RoboSystemsClients {
  public readonly query: QueryClient
  public readonly operator: OperatorClient
  public readonly operations: OperationClient
  public readonly ledger: LedgerClient
  public readonly investor: InvestorClient
  public readonly library: LibraryClient
  /**
   * @deprecated Use `ledger` instead — reports and publish lists are
   * now part of the LedgerClient.
   */
  public readonly reports: LedgerClient
  private config: ResolvedConfig

  constructor(config: RoboSystemsClientConfig = {}) {
    // Get base URL from SDK client config or use provided/default
    const sdkConfig = client.getConfig()

    // Facade REST calls run through the generated ops on this module-level
    // client. They pass their own baseUrl, credential and headers per call,
    // but the transport is still this client's `fetch`. A caller that
    // already supplied one keeps it; we never override an explicit choice.
    if (!sdkConfig.fetch) {
      client.setConfig({
        fetch: createRetryingFetch({
          maxRetries: config.maxRetries ?? DEFAULT_MAX_RETRIES,
          retryDelay: config.retryDelay ?? DEFAULT_RETRY_DELAY_MS,
        }),
      })
    }

    // Extract JWT token using centralized logic
    const token = config.token || extractTokenFromSDKClient()

    // `tokenProvider` falls back to the global SDK clients config so
    // apps can wire refresh once via `setSDKClientConfig({ tokenProvider })`
    // and have the lazy default singleton pick it up automatically.
    const tokenProvider = config.tokenProvider || getSDKClientConfig().tokenProvider

    this.config = {
      baseUrl: config.baseUrl || sdkConfig.baseUrl || 'http://localhost:8000',
      credentials: config.credentials || 'include',
      token,
      tokenProvider,
      headers: config.headers,
      maxRetries: config.maxRetries ?? 5,
      retryDelay: config.retryDelay ?? 1000,
      timeout: config.timeout,
    }

    // Every client that opens an SSE stream gets the tokenProvider too:
    // the stream endpoint authenticates the JWT from the URL, and a
    // captured static token is dead after the first session refresh.
    this.query = new QueryClient({
      baseUrl: this.config.baseUrl,
      credentials: this.config.credentials,
      token: this.config.token,
      tokenProvider: this.config.tokenProvider,
      headers: this.config.headers,
      timeout: this.config.timeout,
    })

    this.operator = new OperatorClient({
      baseUrl: this.config.baseUrl,
      credentials: this.config.credentials,
      token: this.config.token,
      tokenProvider: this.config.tokenProvider,
      headers: this.config.headers,
      timeout: this.config.timeout,
    })

    this.operations = new OperationClient({
      baseUrl: this.config.baseUrl,
      credentials: this.config.credentials,
      token: this.config.token,
      tokenProvider: this.config.tokenProvider,
      headers: this.config.headers,
      maxRetries: this.config.maxRetries,
      retryDelay: this.config.retryDelay,
      timeout: this.config.timeout,
    })

    // LedgerClient / InvestorClient / LibraryClient use GraphQL internally
    // and consult the tokenProvider on every request.
    this.ledger = new LedgerClient({
      baseUrl: this.config.baseUrl,
      credentials: this.config.credentials,
      token: this.config.token,
      tokenProvider: this.config.tokenProvider,
      headers: this.config.headers,
      timeout: this.config.timeout,
      maxRetries: this.config.maxRetries,
      retryDelay: this.config.retryDelay,
    })

    this.investor = new InvestorClient({
      baseUrl: this.config.baseUrl,
      credentials: this.config.credentials,
      token: this.config.token,
      tokenProvider: this.config.tokenProvider,
      headers: this.config.headers,
      timeout: this.config.timeout,
      maxRetries: this.config.maxRetries,
      retryDelay: this.config.retryDelay,
    })

    // Library uses GraphQL and accepts graphId per-call — pass either
    // the `"library"` sentinel (canonical) or any tenant graph_id
    // (tenant library copy + CoA).
    this.library = new LibraryClient({
      baseUrl: this.config.baseUrl,
      credentials: this.config.credentials,
      token: this.config.token,
      tokenProvider: this.config.tokenProvider,
      headers: this.config.headers,
      timeout: this.config.timeout,
      maxRetries: this.config.maxRetries,
      retryDelay: this.config.retryDelay,
    })

    // Reports consolidated into LedgerClient — alias for backward compat
    this.reports = this.ledger
  }

  /**
   * Convenience method to monitor any operation
   */
  async monitorOperation(operationId: string, onProgress?: (progress: any) => void): Promise<any> {
    return this.operations.monitorOperation(operationId, { onProgress })
  }

  /**
   * Create custom SSE client for advanced use cases
   */
  createSSEClient(): SSEClient {
    return new SSEClient({
      baseUrl: this.config.baseUrl,
      credentials: this.config.credentials,
      token: this.config.token,
      tokenProvider: this.config.tokenProvider,
      headers: this.config.headers,
      maxRetries: this.config.maxRetries,
      retryDelay: this.config.retryDelay,
    })
  }

  /**
   * Clean up all active connections
   */
  close(): void {
    this.query.close()
    this.operator.close()
    this.operations.closeAll()
  }
}

// Export all types and classes
export * from './config'
export * from './InvestorClient'
export * from './LedgerClient'
export * from './LibraryClient'
export * from './OperationClient'
export * from './OperatorClient'
export * from './QueryClient'
export * from './SSEClient'

export {
  InvestorClient,
  LedgerClient,
  LibraryClient,
  OperationClient,
  OperatorClient,
  QueryClient,
  SSEClient,
}

// Export React hooks
export {
  useMultipleOperations,
  useOperation,
  useQuery,
  useSDKClients,
  useStreamingQuery,
} from './hooks'

// Lazy initialization of default instance
let _clients: RoboSystemsClients | null = null

function getClients(): RoboSystemsClients {
  if (!_clients) {
    _clients = new RoboSystemsClients()
  }
  return _clients
}

export const clients = {
  get query() {
    return getClients().query
  },
  get operator() {
    return getClients().operator
  },
  get operations() {
    return getClients().operations
  },
  get ledger() {
    return getClients().ledger
  },
  get investor() {
    return getClients().investor
  },
  get library() {
    return getClients().library
  },
  /** @deprecated Use `ledger` instead */
  get reports() {
    return getClients().ledger
  },
  monitorOperation: (operationId: string, onProgress?: (progress: any) => void) =>
    getClients().monitorOperation(operationId, onProgress),
  createSSEClient: () => getClients().createSSEClient(),
  close: () => getClients().close(),
}

// Export convenience functions that use the default instance
export const monitorOperation = (operationId: string, onProgress?: (progress: any) => void) =>
  getClients().monitorOperation(operationId, onProgress)

export const executeQuery = (graphId: string, query: string, parameters?: Record<string, any>) =>
  getClients().query.query(graphId, query, parameters)

export const streamQuery = (
  graphId: string,
  query: string,
  parameters?: Record<string, any>,
  chunkSize?: number
) => getClients().query.streamQuery(graphId, query, parameters, chunkSize)

export const operatorQuery = (graphId: string, message: string, context?: Record<string, any>) =>
  getClients().operator.query(graphId, message, context)
