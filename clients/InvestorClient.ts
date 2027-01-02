'use client'

/**
 * Investor Client for RoboSystems API
 *
 * High-level facade for the RoboInvestor domain: portfolios (via the
 * Portfolio Block molecule), securities (Master Data CRUD), positions
 * (folded into Portfolio Block writes), and portfolio holdings
 * aggregation, and standardization: a company's received report mapped
 * into a framework the fund keeps, then adjusted and its failing checks
 * disposed. Same hybrid transport pattern as `LedgerClient`:
 *
 * - **Reads** go through GraphQL at `/extensions/{graph_id}/graphql`.
 * - **Writes** go through named operations at
 *   `/extensions/roboinvestor/{graph_id}/operations/{operation_name}`.
 *
 * Portfolio + position writes flow through the **Portfolio Block**
 * envelope ops (`create-portfolio-block`, `update-portfolio-block`,
 * `delete-portfolio-block`); atom-level CRUD on portfolios/positions
 * has been retired. Securities remain Master Data CRUD.
 *
 * Every write returns an `OperationEnvelope`; this facade unwraps
 * `envelope.result` and returns a typed shape derived from the GraphQL
 * codegen output (which is the source of truth for read payload types).
 */

import type { TypedDocumentNode } from '@graphql-typed-document-node/core'
import { ClientError } from 'graphql-request'
import {
  adjustReport,
  createIssuer,
  createPortfolioBlock,
  createReportUpload,
  createSecurity,
  deletePortfolioBlock,
  deleteSecurity,
  disposeCheck,
  ingestReport,
  previewReportMapping,
  reviewReportMapping,
  setReportMapping,
  standardizeReport,
  updatePortfolioBlock,
  updateSecurity,
} from '../sdk/sdk.gen'
import type {
  AdjustReportRequest,
  AdjustReportResponse,
  CreateIssuerRequest,
  CreatePortfolioBlockRequest,
  CreateReportUploadRequest,
  CreateReportUploadResponse,
  CreateSecurityRequest,
  DeletePortfolioBlockOperation,
  DisposeCheckRequest,
  DisposeCheckResponse,
  IngestReportRequest,
  IngestReportResponse,
  IssuerResponse,
  PortfolioBlockPortfolioPatch,
  PortfolioBlockPositions,
  PreviewReportMappingRequest,
  PreviewReportMappingResponse,
  ReportMappingResponse,
  ReviewReportMappingRequest,
  ReviewReportMappingResponse,
  SetReportMappingRequest,
  StandardizeReportRequest,
  StandardizeReportResponse,
  UpdatePortfolioBlockOperation,
  UpdateSecurityOperation,
} from '../sdk/types.gen'
import type { TokenProvider } from './graphql/client'
import { GraphQLClientCache, toGraphQLError } from './graphql/client'
import {
  GetInvestorAdjustedReportDocument,
  GetInvestorCheckDispositionsDocument,
  GetInvestorHoldingsDocument,
  GetInvestorPortfolioBlockDocument,
  GetInvestorPositionDocument,
  GetInvestorReportMappingDocument,
  GetInvestorSecurityDocument,
  GetInvestorStandardizationDocument,
  ListInvestorFrameworksDocument,
  ListInvestorPortfoliosDocument,
  ListInvestorPositionsDocument,
  ListInvestorReportMappingsDocument,
  ListInvestorSecuritiesDocument,
  type GetInvestorAdjustedReportQuery,
  type GetInvestorCheckDispositionsQuery,
  type GetInvestorHoldingsQuery,
  type GetInvestorPortfolioBlockQuery,
  type GetInvestorPositionQuery,
  type GetInvestorReportMappingQuery,
  type GetInvestorSecurityQuery,
  type GetInvestorStandardizationQuery,
  type ListInvestorFrameworksQuery,
  type ListInvestorPortfoliosQuery,
  type ListInvestorPositionsQuery,
  type ListInvestorReportMappingsQuery,
  type ListInvestorSecuritiesQuery,
} from './graphql/generated/graphql'
import {
  restCallOptions,
  RoboSystemsApiError,
  throwIfRestFailed,
  type RestCallOptions,
} from './rest'

// Re-export the structured GraphQL error type so consumers importing
// from the `@robosystems/client/investor` subpath can `instanceof` it.
export { GraphQLError } from './graphql/client'
export { RoboSystemsApiError } from './rest'

// ── Friendly types derived from GraphQL codegen ────────────────────────

export type InvestorPortfolioList = NonNullable<ListInvestorPortfoliosQuery['portfolios']>
export type InvestorPortfolioSummary = InvestorPortfolioList['portfolios'][number]

export type InvestorPortfolioBlock = NonNullable<GetInvestorPortfolioBlockQuery['portfolioBlock']>
export type InvestorPositionBlock = InvestorPortfolioBlock['positions'][number]
export type InvestorSecurityLite = InvestorPositionBlock['security']
export type InvestorEntityLite = InvestorPortfolioBlock['owner']

export type InvestorSecurityList = NonNullable<ListInvestorSecuritiesQuery['securities']>
export type InvestorSecuritySummary = InvestorSecurityList['securities'][number]
export type InvestorSecurity = NonNullable<GetInvestorSecurityQuery['security']>

export type InvestorPositionList = NonNullable<ListInvestorPositionsQuery['positions']>
export type InvestorPositionSummary = InvestorPositionList['positions'][number]
export type InvestorPosition = NonNullable<GetInvestorPositionQuery['position']>

export type InvestorHoldings = NonNullable<GetInvestorHoldingsQuery['holdings']>
export type InvestorEntityHolding = InvestorHoldings['holdings'][number]
export type InvestorHeldSecurity = InvestorEntityHolding['securities'][number]

export type InvestorFrameworkList = NonNullable<ListInvestorFrameworksQuery['frameworks']>
export type InvestorFramework = InvestorFrameworkList['frameworks'][number]

export type InvestorReportMappingList = NonNullable<
  ListInvestorReportMappingsQuery['reportMappings']
>
export type InvestorReportMappingSummary = InvestorReportMappingList['mappings'][number]
export type InvestorReportMapping = NonNullable<GetInvestorReportMappingQuery['reportMapping']>

export type InvestorStandardization = NonNullable<
  GetInvestorStandardizationQuery['standardization']
>
export type InvestorAdjustedReport = NonNullable<GetInvestorAdjustedReportQuery['adjustedReport']>
export type InvestorCheckDispositions = NonNullable<
  GetInvestorCheckDispositionsQuery['checkDispositions']
>

// ── Client ──────────────────────────────────────────────────────────────

interface InvestorClientConfig {
  baseUrl: string
  credentials?: 'include' | 'same-origin' | 'omit'
  headers?: Record<string, string>
  /** Static credential — use `tokenProvider` instead if the JWT rotates. */
  token?: string
  /**
   * Dynamic credential callback. When set, invoked on every GraphQL
   * request and REST write so refreshes flow through automatically.
   */
  tokenProvider?: TokenProvider
  /** GraphQL and REST request timeout in milliseconds (default 60s). */
  timeout?: number
  /**
   * Replays of a rate-limited (429) request. Defaults to
   * `DEFAULT_MAX_RETRIES`; set `0` to surface the rejection immediately.
   */
  maxRetries?: number
  /** Base of the retry backoff, in milliseconds. */
  retryDelay?: number
}

export class InvestorClient {
  private config: InvestorClientConfig
  private gql: GraphQLClientCache

  constructor(config: InvestorClientConfig) {
    this.config = config
    this.gql = new GraphQLClientCache(config)
  }

  // ── Portfolios (reads) ──────────────────────────────────────────────

  /** List portfolios with pagination. */
  async listPortfolios(
    graphId: string,
    options?: { limit?: number; offset?: number }
  ): Promise<InvestorPortfolioList | null> {
    return this.gqlQuery(
      graphId,
      ListInvestorPortfoliosDocument,
      {
        limit: options?.limit ?? 100,
        offset: options?.offset ?? 0,
      },
      'List portfolios',
      (data) => data.portfolios
    )
  }

  /**
   * Get the Portfolio Block — molecule envelope with portfolio,
   * positions, securities, and entity references in a single read.
   * Returns null if the portfolio doesn't exist.
   */
  async getPortfolioBlock(
    graphId: string,
    portfolioId: string
  ): Promise<InvestorPortfolioBlock | null> {
    return this.gqlQuery(
      graphId,
      GetInvestorPortfolioBlockDocument,
      { portfolioId },
      'Get portfolio block',
      (data) => data.portfolioBlock
    )
  }

  // ── Portfolio Block (writes) ────────────────────────────────────────

  /**
   * Create a portfolio (with optional initial positions) atomically.
   * Each position references an existing security; this op never mints
   * securities — use `createSecurity` first.
   */
  async createPortfolioBlock(
    graphId: string,
    body: CreatePortfolioBlockRequest
  ): Promise<InvestorPortfolioBlock> {
    const envelope = await this.callOperation('Create portfolio block', (o) =>
      createPortfolioBlock({ ...o, path: { graph_id: graphId }, body })
    )
    return rawToPortfolioBlock(
      this.requireResult(
        'Create portfolio block',
        envelope.result
      ) as unknown as RawPortfolioBlockResponse
    )
  }

  /**
   * Patch portfolio fields and apply position deltas (`add`, `update`,
   * `dispose`) atomically. All deltas roll back together on failure.
   * Pass only the fields/deltas you want changed — anything omitted
   * is left untouched.
   */
  async updatePortfolioBlock(
    graphId: string,
    portfolioId: string,
    updates: {
      portfolio?: PortfolioBlockPortfolioPatch
      positions?: PortfolioBlockPositions
    }
  ): Promise<InvestorPortfolioBlock> {
    const body: UpdatePortfolioBlockOperation = {
      portfolio_id: portfolioId,
      ...updates,
    }
    const envelope = await this.callOperation('Update portfolio block', (o) =>
      updatePortfolioBlock({ ...o, path: { graph_id: graphId }, body })
    )
    return rawToPortfolioBlock(
      this.requireResult(
        'Update portfolio block',
        envelope.result
      ) as unknown as RawPortfolioBlockResponse
    )
  }

  /**
   * Cascade-delete the portfolio plus all of its positions. When the
   * portfolio still has active positions, the request must include
   * `confirmActivePositions: true` — safety belt to prevent accidental
   * cascade. Disposed-only portfolios delete without the flag.
   */
  async deletePortfolioBlock(
    graphId: string,
    portfolioId: string,
    options?: { confirmActivePositions?: boolean }
  ): Promise<{ deleted: boolean }> {
    const body: DeletePortfolioBlockOperation = {
      portfolio_id: portfolioId,
      confirm_active_positions: options?.confirmActivePositions ?? false,
    }
    const envelope = await this.callOperation('Delete portfolio block', (o) =>
      deletePortfolioBlock({ ...o, path: { graph_id: graphId }, body })
    )
    return envelope.result ?? { deleted: true }
  }

  // ── Securities ──────────────────────────────────────────────────────

  /** List securities with pagination and filters. */
  async listSecurities(
    graphId: string,
    options?: {
      entityId?: string
      securityType?: string
      isActive?: boolean
      limit?: number
      offset?: number
    }
  ): Promise<InvestorSecurityList | null> {
    return this.gqlQuery(
      graphId,
      ListInvestorSecuritiesDocument,
      {
        entityId: options?.entityId ?? null,
        securityType: options?.securityType ?? null,
        isActive: options?.isActive ?? null,
        limit: options?.limit ?? 100,
        offset: options?.offset ?? 0,
      },
      'List securities',
      (data) => data.securities
    )
  }

  /** Get a single security by id. Returns null if it doesn't exist. */
  async getSecurity(graphId: string, securityId: string): Promise<InvestorSecurity | null> {
    return this.gqlQuery(
      graphId,
      GetInvestorSecurityDocument,
      { securityId },
      'Get security',
      (data) => data.security
    )
  }

  /**
   * Create a new security. `entity_id` is the issuer. Without one,
   * `source_graph_id` (the issuer's own graph) links the security to the
   * entity this graph already holds for that graph, or, when there is none
   * yet, once a report shared from it arrives.
   */
  async createSecurity(graphId: string, body: CreateSecurityRequest): Promise<InvestorSecurity> {
    const envelope = await this.callOperation('Create security', (o) =>
      createSecurity({ ...o, path: { graph_id: graphId }, body })
    )
    return rawToInvestorSecurity(
      this.requireResult('Create security', envelope.result) as unknown as RawSecurityResponse
    )
  }

  // ── Issuers and received reports ────────────────────────────────────

  /**
   * Add a company the fund holds or follows that keeps its books elsewhere.
   * The issuer is an entity in this graph: pass its `id` to `createSecurity`
   * as `entity_id` and to `ingestReport`.
   */
  async createIssuer(graphId: string, body: CreateIssuerRequest): Promise<IssuerResponse> {
    const envelope = await this.callOperation('Create issuer', (o) =>
      createIssuer({ ...o, path: { graph_id: graphId }, body })
    )
    return this.requireResult('Create issuer', envelope.result) as IssuerResponse
  }

  /**
   * Load a report a company sent onto its entity. The body names the
   * `entity_id` and gives the report as exactly one of `holon`, `tavi` or
   * `report` (rows read from a PDF or a workbook), or names it: by
   * `upload_id` (a file uploaded with `createReportUpload`) or by `filing`
   * (a listed company's filing). Set `dry_run` to check it and write
   * nothing. A report that does not check is refused with each reason.
   */
  async ingestReport(graphId: string, body: IngestReportRequest): Promise<IngestReportResponse> {
    const envelope = await this.callOperation('Ingest report', (o) =>
      ingestReport({ ...o, path: { graph_id: graphId }, body })
    )
    return this.requireResult('Ingest report', envelope.result) as IngestReportResponse
  }

  /**
   * Start uploading a report file too large to pass as text. Returns an
   * `upload_id` and an `upload_command` that sends the file straight to
   * storage; run it, then call `ingestReport` with the `upload_id`. This
   * call records nothing.
   */
  async createReportUpload(
    graphId: string,
    body: CreateReportUploadRequest
  ): Promise<CreateReportUploadResponse> {
    const envelope = await this.callOperation('Create report upload', (o) =>
      createReportUpload({ ...o, path: { graph_id: graphId }, body })
    )
    return this.requireResult('Create report upload', envelope.result) as CreateReportUploadResponse
  }

  /** Update a security's metadata. Only provided fields are applied. */
  async updateSecurity(
    graphId: string,
    securityId: string,
    updates: Omit<UpdateSecurityOperation, 'security_id'>
  ): Promise<InvestorSecurity> {
    const envelope = await this.callOperation('Update security', (o) =>
      updateSecurity({
        ...o,
        path: { graph_id: graphId },
        body: {
          ...updates,
          security_id: securityId,
        } as UpdateSecurityOperation,
      })
    )
    return rawToInvestorSecurity(
      this.requireResult('Update security', envelope.result) as unknown as RawSecurityResponse
    )
  }

  /** Soft-delete a security (sets is_active=false). */
  async deleteSecurity(graphId: string, securityId: string): Promise<{ deleted: boolean }> {
    const envelope = await this.callOperation('Delete security', (o) =>
      deleteSecurity({ ...o, path: { graph_id: graphId }, body: { security_id: securityId } })
    )
    return envelope.result ?? { deleted: true }
  }

  // ── Standardization (writes) ────────────────────────────────────────

  /**
   * Store how one company's reported lines map into a framework. A mapping
   * is per company and framework; setting it again replaces the earlier one
   * and counts its version up. It is a draft until reviewed
   * (`reviewReportMapping`). For a framework that is a reporting style, code
   * places the report's lines and the body carries `fixes` in place of
   * `rules`: the lines to read otherwise than code reads them.
   */
  async setReportMapping(
    graphId: string,
    body: SetReportMappingRequest
  ): Promise<ReportMappingResponse> {
    const envelope = await this.callOperation('Set report mapping', (o) =>
      setReportMapping({ ...o, path: { graph_id: graphId }, body })
    )
    return this.requireResult('Set report mapping', envelope.result) as ReportMappingResponse
  }

  /**
   * Read a mapping as a reviewer needs it, storing nothing: each framework
   * line with the reported lines that fill it. With a `report_id`, each line
   * also carries its values and the checks of a dry run for each period.
   */
  async previewReportMapping(
    graphId: string,
    body: PreviewReportMappingRequest
  ): Promise<PreviewReportMappingResponse> {
    const envelope = await this.callOperation('Preview report mapping', (o) =>
      previewReportMapping({ ...o, path: { graph_id: graphId }, body })
    )
    return this.requireResult(
      'Preview report mapping',
      envelope.result
    ) as PreviewReportMappingResponse
  }

  /**
   * Record a person's review of a mapping: `reviewed`, or back to `draft`,
   * with an optional note. The review is of this version; setting the
   * mapping again starts a new, unreviewed one.
   */
  async reviewReportMapping(
    graphId: string,
    body: ReviewReportMappingRequest
  ): Promise<ReviewReportMappingResponse> {
    const envelope = await this.callOperation('Review report mapping', (o) =>
      reviewReportMapping({ ...o, path: { graph_id: graphId }, body })
    )
    return this.requireResult(
      'Review report mapping',
      envelope.result
    ) as ReviewReportMappingResponse
  }

  /**
   * Project a received report through its company's mapping into the
   * framework. A result that passes is stored as a second report, in the
   * framework's names; the call returns its checks and metrics. Set
   * `dry_run` to see the result and store nothing.
   */
  async standardizeReport(
    graphId: string,
    body: StandardizeReportRequest
  ): Promise<StandardizeReportResponse> {
    const envelope = await this.callOperation('Standardize report', (o) =>
      standardizeReport({ ...o, path: { graph_id: graphId }, body })
    )
    return this.requireResult('Standardize report', envelope.result) as StandardizeReportResponse
  }

  /**
   * Record an analyst's adjustment on one line of a standardized report:
   * an amount, a reason and a category. Nothing reported is changed; the
   * adjusted values and metrics are returned beside the reported ones.
   * Called with only a `report_id`, it reads what stands and writes nothing.
   */
  async adjustReport(graphId: string, body: AdjustReportRequest): Promise<AdjustReportResponse> {
    const envelope = await this.callOperation('Adjust report', (o) =>
      adjustReport({ ...o, path: { graph_id: graphId }, body })
    )
    return this.requireResult('Adjust report', envelope.result) as AdjustReportResponse
  }

  /**
   * Record a judgement on a total a received report states that does not
   * foot: a category and a reason. It changes no number; the check still
   * fails, and reads as looked at. Called with only a `report_id`, it reads
   * the failing checks and what stands on each, and writes nothing.
   */
  async disposeCheck(graphId: string, body: DisposeCheckRequest): Promise<DisposeCheckResponse> {
    const envelope = await this.callOperation('Dispose check', (o) =>
      disposeCheck({ ...o, path: { graph_id: graphId }, body })
    )
    return this.requireResult('Dispose check', envelope.result) as DisposeCheckResponse
  }

  // ── Standardization (reads) ─────────────────────────────────────────

  /**
   * List the frameworks this graph holds. A framework is a taxonomy block
   * of type `custom_ontology`: the statements and metrics the fund reads
   * every company in.
   */
  async listFrameworks(graphId: string): Promise<InvestorFrameworkList | null> {
    return this.gqlQuery(
      graphId,
      ListInvestorFrameworksDocument,
      {},
      'List frameworks',
      (data) => data.frameworks
    )
  }

  /**
   * List report mappings, optionally for one company (`entityId`) or one
   * framework (`taxonomyId`). A mapping is per company and framework.
   */
  async listReportMappings(
    graphId: string,
    options?: { entityId?: string; taxonomyId?: string }
  ): Promise<InvestorReportMappingList | null> {
    return this.gqlQuery(
      graphId,
      ListInvestorReportMappingsDocument,
      {
        entityId: options?.entityId ?? null,
        taxonomyId: options?.taxonomyId ?? null,
      },
      'List report mappings',
      (data) => data.reportMappings
    )
  }

  /**
   * Get one mapping with its rules and ties. With `reportId`, each line
   * carries its values and each period its checks, as a dry run would find
   * them. Nothing is stored.
   */
  async getReportMapping(
    graphId: string,
    mappingId: string,
    options?: { reportId?: string; faceSections?: string[] }
  ): Promise<InvestorReportMapping | null> {
    return this.gqlQuery(
      graphId,
      GetInvestorReportMappingDocument,
      {
        mappingId,
        reportId: options?.reportId ?? null,
        faceSections: options?.faceSections ?? null,
      },
      'Get report mapping',
      (data) => data.reportMapping
    )
  }

  /**
   * Get what a standardized report was made from: the received report, the
   * mapping and framework versions, its checks and what was left. Returns
   * null for a report that was not made by standardization.
   */
  async getStandardization(
    graphId: string,
    reportId: string
  ): Promise<InvestorStandardization | null> {
    return this.gqlQuery(
      graphId,
      GetInvestorStandardizationDocument,
      { reportId },
      'Get standardization',
      (data) => data.standardization
    )
  }

  /**
   * Get a standardized report with its adjustments applied: each line and
   * metric reported and adjusted, side by side. The adjusted read never
   * changes what was reported. `periodEnd` picks one period of the report.
   */
  async getAdjustedReport(
    graphId: string,
    reportId: string,
    options?: { periodEnd?: string }
  ): Promise<InvestorAdjustedReport | null> {
    return this.gqlQuery(
      graphId,
      GetInvestorAdjustedReportDocument,
      { reportId, periodEnd: options?.periodEnd ?? null },
      'Get adjusted report',
      (data) => data.adjustedReport
    )
  }

  /**
   * Get a received report's totals that do not foot, each with the
   * disposition standing on it and whether that still holds.
   */
  async getCheckDispositions(
    graphId: string,
    reportId: string
  ): Promise<InvestorCheckDispositions | null> {
    return this.gqlQuery(
      graphId,
      GetInvestorCheckDispositionsDocument,
      { reportId },
      'Get check dispositions',
      (data) => data.checkDispositions
    )
  }

  // ── Positions (reads only — writes folded into Portfolio Block) ─────

  /** List positions with pagination and filters. */
  async listPositions(
    graphId: string,
    options?: {
      portfolioId?: string
      securityId?: string
      status?: string
      limit?: number
      offset?: number
    }
  ): Promise<InvestorPositionList | null> {
    return this.gqlQuery(
      graphId,
      ListInvestorPositionsDocument,
      {
        portfolioId: options?.portfolioId ?? null,
        securityId: options?.securityId ?? null,
        status: options?.status ?? null,
        limit: options?.limit ?? 100,
        offset: options?.offset ?? 0,
      },
      'List positions',
      (data) => data.positions
    )
  }

  /** Get a single position by id. Returns null if it doesn't exist. */
  async getPosition(graphId: string, positionId: string): Promise<InvestorPosition | null> {
    return this.gqlQuery(
      graphId,
      GetInvestorPositionDocument,
      { positionId },
      'Get position',
      (data) => data.position
    )
  }

  // ── Holdings (aggregation) ─────────────────────────────────────────

  /**
   * Get portfolio holdings grouped by entity. Returns the full list of
   * securities held and aggregate cost-basis / current-value for each
   * entity in the portfolio.
   */
  async getHoldings(graphId: string, portfolioId: string): Promise<InvestorHoldings | null> {
    return this.gqlQuery(
      graphId,
      GetInvestorHoldingsDocument,
      { portfolioId },
      'Get holdings',
      (data) => data.holdings
    )
  }

  // ── Internal helpers ────────────────────────────────────────────────

  private async gqlQuery<TData, TVars extends object, TResult>(
    graphId: string,
    document: TypedDocumentNode<TData, TVars>,
    variables: TVars | undefined,
    label: string,
    pick: (data: TData) => TResult
  ): Promise<TResult> {
    try {
      const client = this.gql.get(graphId)

      const raw = client.request as (doc: unknown, vars?: unknown) => Promise<any>
      const data = (await raw.call(client, document, variables)) as TData
      return pick(data)
    } catch (err) {
      if (err instanceof ClientError) {
        throw toGraphQLError(label, err)
      }
      throw err
    }
  }

  // Generic over the SDK call's response shape so typed ops (e.g.
  // `createPortfolioBlock`, which returns
  // `OperationEnvelopePortfolioBlockEnvelope`) flow through with a typed
  // `envelope.result` instead of being widened to `unknown`. Untyped ops
  // continue to land as `OperationEnvelope` automatically.
  private async callOperation<T>(
    label: string,
    call: (options: RestCallOptions) => Promise<{ data?: T; error?: unknown; response?: Response }>
  ): Promise<T> {
    const response = await call(await restCallOptions(this.config))
    throwIfRestFailed(label, response)
    if (response.data === undefined) {
      throw new RoboSystemsApiError(`${label} failed: empty response`, {
        status: response.response?.status,
      })
    }
    return response.data
  }

  /**
   * Unwrap the result from an OperationEnvelope. Throws when the server
   * returned an envelope with no `result` — generally a sign that a
   * synchronous operation failed silently.
   */
  private requireResult<T>(label: string, result: T | null | undefined): T {
    if (result === null || result === undefined) {
      throw new Error(`${label}: operation envelope had no result`)
    }
    return result
  }
}

// ── Module-private conversion helpers ─────────────────────────────────
//
// The RoboInvestor write operations return Pydantic-serialized envelopes
// where `result` is in snake_case. The GraphQL-derived `Investor*` types
// are in camelCase (matching the read path). These helpers are the single
// place where we bridge the two naming conventions on the write path,
// mirroring the equivalent helpers in `LedgerClient`. Keeping the unsafe
// `as unknown as` cast localized here means a backend schema drift surfaces
// in one place rather than silently at every call site.

interface RawSecurityResponse {
  id: string
  entity_id: string | null
  entity_name: string | null
  source_graph_id: string | null
  name: string
  security_type: string
  security_subtype: string | null
  terms: unknown
  is_active: boolean
  authorized_shares: number | null
  outstanding_shares: number | null
  created_at: string
  updated_at: string
}

interface RawEntityLite {
  id: string
  name: string
  source_graph_id: string | null
}

interface RawSecurityLite {
  id: string
  name: string
  security_type: string
  security_subtype: string | null
  is_active: boolean
  issuer: RawEntityLite | null
  source_graph_id: string | null
}

interface RawPositionBlock {
  id: string
  quantity: number
  quantity_type: string
  cost_basis_dollars: number
  current_value_dollars: number | null
  valuation_date: string | null
  valuation_source: string | null
  acquisition_date: string | null
  status: string
  notes: string | null
  security: RawSecurityLite
}

interface RawPortfolioBlockResponse {
  id: string
  name: string
  description: string | null
  strategy: string | null
  inception_date: string | null
  base_currency: string
  owner: RawEntityLite | null
  positions: RawPositionBlock[]
  total_cost_basis_dollars: number
  total_current_value_dollars: number | null
  active_position_count: number
  marked_position_count?: number
  current_value_is_partial?: boolean
  created_at: string
  updated_at: string
}

function rawToInvestorSecurity(raw: RawSecurityResponse): InvestorSecurity {
  return {
    id: raw.id,
    entityId: raw.entity_id,
    entityName: raw.entity_name,
    sourceGraphId: raw.source_graph_id,
    name: raw.name,
    securityType: raw.security_type,
    securitySubtype: raw.security_subtype,
    terms: raw.terms,
    isActive: raw.is_active,
    authorizedShares: raw.authorized_shares,
    outstandingShares: raw.outstanding_shares,
    createdAt: raw.created_at,
    updatedAt: raw.updated_at,
  }
}

function rawToEntityLite(raw: RawEntityLite | null): InvestorEntityLite {
  if (raw === null) return null
  return {
    id: raw.id,
    name: raw.name,
    sourceGraphId: raw.source_graph_id,
  }
}

function rawToSecurityLite(raw: RawSecurityLite): InvestorSecurityLite {
  return {
    id: raw.id,
    name: raw.name,
    securityType: raw.security_type,
    securitySubtype: raw.security_subtype,
    isActive: raw.is_active,
    issuer: rawToEntityLite(raw.issuer),
    sourceGraphId: raw.source_graph_id,
  }
}

function rawToPositionBlock(raw: RawPositionBlock): InvestorPositionBlock {
  return {
    id: raw.id,
    quantity: raw.quantity,
    quantityType: raw.quantity_type,
    costBasisDollars: raw.cost_basis_dollars,
    currentValueDollars: raw.current_value_dollars,
    valuationDate: raw.valuation_date,
    valuationSource: raw.valuation_source,
    acquisitionDate: raw.acquisition_date,
    status: raw.status,
    notes: raw.notes,
    security: rawToSecurityLite(raw.security),
  }
}

function rawToPortfolioBlock(raw: RawPortfolioBlockResponse): InvestorPortfolioBlock {
  return {
    id: raw.id,
    name: raw.name,
    description: raw.description,
    strategy: raw.strategy,
    inceptionDate: raw.inception_date,
    baseCurrency: raw.base_currency,
    owner: rawToEntityLite(raw.owner),
    positions: raw.positions.map(rawToPositionBlock),
    totalCostBasisDollars: raw.total_cost_basis_dollars,
    totalCurrentValueDollars: raw.total_current_value_dollars,
    activePositionCount: raw.active_position_count,
    markedPositionCount: raw.marked_position_count ?? 0,
    currentValueIsPartial: raw.current_value_is_partial ?? false,
    createdAt: raw.created_at,
    updatedAt: raw.updated_at,
  }
}
