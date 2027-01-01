'use client'

/**
 * Ledger Client for RoboSystems API
 *
 * High-level facade for everything the RoboLedger domain exposes:
 * entity, chart of accounts, transactions, taxonomy + mappings, fiscal
 * calendar, schedules, reports, and publish lists.
 *
 * **Transport split:**
 * - **Reads** go through GraphQL at `/extensions/{graph_id}/graphql`
 *   (via `graphql-request`, with typed documents produced by GraphQL
 *   Code Generator). The graph is in the URL, not in the query.
 * - **Writes** go through named command operations at
 *   `/extensions/roboledger/{graph_id}/operations/{operation_name}`
 *   (via the OpenAPI-generated command functions in `../sdk/sdk.gen`,
 *   called with this facade's own `baseUrl`, credential and headers).
 *   Each command returns an `OperationEnvelope`; the facade unwraps
 *   `envelope.result`.
 *
 * Consumers don't need to know which transport a method uses — the
 * facade signature stays stable. Most write results are the generated
 * (snake_case) response types the typed envelopes carry; a few are
 * mapped to the camelCase read shapes, and ops whose envelope `result`
 * is untyped are cast to a local raw type before mapping.
 */

import type { TypedDocumentNode } from '@graphql-typed-document-node/core'
import { ClientError } from 'graphql-request'
import {
  acceptSuggestions,
  addPublishListMembers,
  autoMapElements,
  bindTextBlock,
  blockSourceGraph,
  buildFactGrid,
  changeCalendarStart,
  closePeriod,
  computeMetrics,
  confirmMappingAssociation,
  consolidationWorksheet,
  createAgent,
  createDimension,
  createEntity,
  createEventBlock,
  createEventHandler,
  createInformationBlock,
  createMappingAssociation,
  createPublishList,
  createReport,
  createTaxonomyBlock,
  deleteInformationBlock,
  deleteJournalEntry,
  deleteMappingAssociation,
  deletePublishList,
  deleteReport,
  deleteTaxonomyBlock,
  evaluateRules,
  fileReport,
  financialStatementAnalysis,
  initializeChartOfAccounts,
  initializeLedger,
  learnClassificationDefaults,
  linkBankAccount,
  linkEntityTaxonomy,
  liveFinancialStatement,
  previewConsolidationEntries,
  previewEventBlock,
  previewReconciliations,
  previewReconcilingItem,
  previewSchedule,
  promoteObligations,
  proposeConsolidationEntries,
  rebuildSchedule,
  recordAcquisition,
  recordDeconsolidation,
  recordOpeningBalance,
  recordOwnershipChange,
  recordStatementBalance,
  refreshReconciliations,
  regenerateReport,
  removePublishListMember,
  reopenPeriod,
  resolveReconcilingItem,
  revokeReportShare,
  setAllocationOverride,
  setCloseTarget,
  setReconciliationPolicy,
  shareReport,
  signOffReconciliation,
  transitionFilingStatus,
  unblockSourceGraph,
  updateAgent,
  updateDimension,
  updateEntity,
  updateEventBlock,
  updateEventHandler,
  updateInformationBlock,
  updateJournalEntry,
  updatePublishList,
  updateTaxonomyBlock,
} from '../sdk/sdk.gen'
import type {
  AcceptSuggestionsRequest,
  AcceptSuggestionsResponse,
  AcquisitionResponse,
  AddPublishListMembersOperation,
  AllocationOverrideResponse,
  AssociationResponse,
  AutoMapElementsOperation,
  BindTextBlockRequest,
  BindTextBlockResponse,
  BlockedSourceGraphResponse,
  BlockSourceGraphResult,
  ChangeCalendarStartRequest,
  ClosePeriodOperation,
  ComputeMetricsRequest,
  ComputeMetricsResponse,
  ConfirmMappingAssociationOperation,
  ConsolidationProposal,
  ConsolidationWorksheetRequest,
  ConsolidationWorksheetResponse,
  CreateAgentRequest,
  CreateDimensionRequest,
  CreateEntityRequest,
  CreateEventBlockRequest,
  CreateEventHandlerRequest,
  CreateInformationBlockRequest,
  CreateMappingAssociationOperation,
  CreatePublishListRequest,
  CreateReportRequest,
  CreateScheduleArm,
  CreateTaxonomyBlockRequest,
  CreateViewRequest,
  DeconsolidationResponse,
  DeleteInformationBlockRequest,
  DeleteInformationBlockResponse,
  DeleteJournalEntryRequest,
  DeleteMappingAssociationOperation,
  DeleteResult,
  DeleteTaxonomyBlockRequest,
  DeleteTaxonomyBlockResponse,
  DimensionResponse,
  EntityTaxonomyResponse,
  EntryTemplateRequest,
  EvaluateRulesRequest,
  EvaluateRulesResponse,
  EventBlockEnvelope,
  EventHandlerResponse,
  FileReportRequest,
  FinancialStatementAnalysisRequest,
  FinancialStatementAnalysisResponse,
  InformationBlockEnvelope,
  InitializeChartOfAccountsRequest,
  InitializeChartOfAccountsResponse,
  InitializeLedgerRequest,
  JournalEntryResponse,
  LearnClassificationDefaultsResponse,
  LedgerAgentResponse,
  LedgerEntityResponse,
  LinkBankAccountRequest,
  LinkBankAccountResponse,
  LinkEntityTaxonomyRequest,
  LiveFinancialStatementRequest,
  LiveFinancialStatementResponse,
  LoanTermsRequest,
  OperationEnvelope,
  OwnershipChangeResponse,
  PreviewConsolidationEntriesResponse,
  PreviewEventBlockResponse,
  PreviewReconciliationsRequest,
  PreviewScheduleRequest,
  PromoteObligationsRequest,
  PromoteObligationsResponse,
  ProposeConsolidationEntriesResponse,
  PublishListMemberResponse,
  PublishListResponse,
  RebuildScheduleRequest,
  ReconciliationComponent,
  ReconciliationListResponse,
  ReconciliationPolicyResponse,
  ReconciliationPreviewResponse,
  ReconciliationRollForward,
  ReconciliationRow,
  ReconciliationSummary,
  ReconcilingItemPlan,
  RecordAcquisitionRequest,
  RecordDeconsolidationRequest,
  RecordOpeningBalanceRequest,
  RecordOwnershipChangeRequest,
  RecordStatementBalanceRequest,
  RefreshReconciliationsRequest,
  ReopenPeriodOperation,
  ReportResponse,
  ResolveReconcilingItemRequest,
  ResolveReconcilingItemResponse,
  RevokeReportShareResponse,
  ScheduleMetadataRequest,
  SetAllocationOverrideRequest,
  SetCloseTargetOperation,
  SetReconciliationPolicyRequest,
  ShareReportResponse,
  SignOffReconciliationRequest,
  TaxonomyBlockEnvelope,
  TransitionFilingStatusRequest,
  UpdateAgentRequest,
  UpdateDimensionRequest,
  UpdateEntityRequest,
  UpdateEventBlockRequest,
  UpdateEventHandlerRequest,
  UpdateInformationBlockRequest,
  UpdateJournalEntryRequest,
  UpdatePublishListOperation,
  UpdateTaxonomyBlockRequest,
  ViewResponse,
} from '../sdk/types.gen'
import type { TokenProvider } from './graphql/client'
import { GraphQLClientCache, toGraphQLError } from './graphql/client'
import {
  AgedPayablesDocument,
  AgedReceivablesDocument,
  ClassificationStatsDocument,
  DischargeCandidatesDocument,
  FlowCandidatesDocument,
  GetInformationBlockDocument,
  GetInformationBlockWindowedDocument,
  GetLedgerAccountRegisterDocument,
  GetLedgerAccountRollupsDocument,
  GetLedgerAccountTreeDocument,
  GetLedgerAgentDocument,
  GetLedgerAllocationShareDocument,
  GetLedgerClosingBookStructuresDocument,
  GetLedgerEntityDocument,
  GetLedgerEventBlockDocument,
  GetLedgerEventHandlerDocument,
  GetLedgerFiscalCalendarDocument,
  GetLedgerMappedTrialBalanceDocument,
  GetLedgerMappingCoverageDocument,
  GetLedgerMappingDocument,
  GetLedgerPeriodCloseStatusDocument,
  GetLedgerPeriodDraftsDocument,
  GetLedgerPublishListDocument,
  GetLedgerReportDocument,
  GetLedgerReportDownloadUrlDocument,
  GetLedgerReportingTaxonomyDocument,
  GetLedgerReportPackageDocument,
  GetLedgerStatementDocument,
  GetLedgerSummaryDocument,
  GetLedgerTransactionDocument,
  GetLedgerTrialBalanceDocument,
  ListChartTemplatesDocument,
  ListIndustriesDocument,
  ListInformationBlocksDocument,
  ListInformationBlockSummariesDocument,
  ListLedgerAccountsDocument,
  ListLedgerAgentsDocument,
  ListLedgerAllocationOverridesDocument,
  ListLedgerBankAccountsDocument,
  ListLedgerBankAccountsQuery,
  ListLedgerBlockedSourceGraphsDocument,
  ListLedgerDimensionsDocument,
  ListLedgerElementsDocument,
  ListLedgerEntitiesDocument,
  ListLedgerEventBlocksDocument,
  ListLedgerEventHandlersDocument,
  ListLedgerJournalEntriesDocument,
  ListLedgerMappingsDocument,
  ListLedgerPublishListsDocument,
  ListLedgerReconciliationsDocument,
  ListLedgerReportsDocument,
  ListLedgerReportSharesDocument,
  ListLedgerStructuresDocument,
  ListLedgerTaxonomiesDocument,
  ListLedgerTransactionsDocument,
  ListLedgerUnmappedElementsDocument,
  MappingCandidatesDocument,
  OpenItemsForAgentDocument,
  type AgedReceivablesQuery,
  type ClassificationStatsQuery,
  type DischargeCandidatesQuery,
  type FlowCandidatesQuery,
  type GetInformationBlockQuery,
  type GetLedgerAccountRegisterQuery,
  type GetLedgerAccountRollupsQuery,
  type GetLedgerAccountTreeQuery,
  type GetLedgerAgentQuery,
  type GetLedgerAllocationShareQuery,
  type GetLedgerClosingBookStructuresQuery,
  type GetLedgerEntityQuery,
  type GetLedgerEventBlockQuery,
  type GetLedgerFiscalCalendarQuery,
  type GetLedgerMappedTrialBalanceQuery,
  type GetLedgerMappingCoverageQuery,
  type GetLedgerMappingQuery,
  type GetLedgerPeriodCloseStatusQuery,
  type GetLedgerPeriodDraftsQuery,
  type GetLedgerPublishListQuery,
  type GetLedgerReportingTaxonomyQuery,
  type GetLedgerReportPackageQuery,
  type GetLedgerReportQuery,
  type GetLedgerStatementQuery,
  type GetLedgerSummaryQuery,
  type GetLedgerTransactionQuery,
  type GetLedgerTrialBalanceQuery,
  type ListChartTemplatesQuery,
  type ListIndustriesQuery,
  type ListInformationBlocksQuery,
  type ListInformationBlockSummariesQuery,
  type ListLedgerAccountsQuery,
  type ListLedgerAgentsQuery,
  type ListLedgerAllocationOverridesQuery,
  type ListLedgerBlockedSourceGraphsQuery,
  type ListLedgerDimensionsQuery,
  type ListLedgerElementsQuery,
  type ListLedgerEntitiesQuery,
  type ListLedgerEventBlocksQuery,
  type ListLedgerEventHandlersQuery,
  type ListLedgerJournalEntriesQuery,
  type ListLedgerMappingsQuery,
  type ListLedgerPublishListsQuery,
  type ListLedgerReconciliationsQuery,
  type ListLedgerReportSharesQuery,
  type ListLedgerReportsQuery,
  type ListLedgerStructuresQuery,
  type ListLedgerTaxonomiesQuery,
  type ListLedgerTransactionsQuery,
  type ListLedgerUnmappedElementsQuery,
  type MappingCandidatesQuery,
  type OpenItemsForAgentQuery,
  type ReportDownloadFormat,
  type ReportLifecycle,
} from './graphql/generated/graphql'
import {
  restCallOptions,
  RoboSystemsApiError,
  throwIfRestFailed,
  withIdempotencyKey,
  type RestCallOptions,
} from './rest'

// Re-export the structured GraphQL error type so consumers importing
// from the `@robosystems/client/ledger` subpath can `instanceof` it.
export { GraphQLError } from './graphql/client'
export { RoboSystemsApiError } from './rest'
export type { ReportLifecycle }

// ── Friendly types derived from GraphQL codegen ────────────────────────
//
// These are the single source of truth for read payload shapes. Write
// methods also return these where the operation result is semantically
// the same thing (e.g. close-period returns the updated fiscal calendar,
// the same shape as the fiscalCalendar read).

export type LedgerEntity = NonNullable<GetLedgerEntityQuery['entity']>
export type LedgerEntitySummary = ListLedgerEntitiesQuery['entities'][number]

export type LedgerSummary = NonNullable<GetLedgerSummaryQuery['summary']>

export type LedgerAccountList = NonNullable<ListLedgerAccountsQuery['accounts']>
export type LedgerAccount = LedgerAccountList['accounts'][number]
export type LedgerAccountTree = NonNullable<GetLedgerAccountTreeQuery['accountTree']>
export type LedgerAccountRollups = NonNullable<GetLedgerAccountRollupsQuery['accountRollups']>
export type LedgerBankAccountList = NonNullable<ListLedgerBankAccountsQuery['bankAccounts']>
export type LedgerBankAccount = LedgerBankAccountList['accounts'][number]

export type LedgerTrialBalance = NonNullable<GetLedgerTrialBalanceQuery['trialBalance']>
export type LedgerAccountRegister = NonNullable<GetLedgerAccountRegisterQuery['accountRegister']>
export type LedgerMappedTrialBalance = NonNullable<
  GetLedgerMappedTrialBalanceQuery['mappedTrialBalance']
>

export type LedgerTransactionList = NonNullable<ListLedgerTransactionsQuery['transactions']>
export type LedgerTransactionListItem = LedgerTransactionList['transactions'][number]
export type LedgerTransaction = NonNullable<GetLedgerTransactionQuery['transaction']>

export type LedgerJournalEntryList = NonNullable<ListLedgerJournalEntriesQuery['journalEntries']>
export type LedgerJournalEntry = LedgerJournalEntryList['entries'][number]

export type LedgerEventBlock = ListLedgerEventBlocksQuery['eventBlocks'][number]
export type LedgerEventBlockDetail = NonNullable<GetLedgerEventBlockQuery['eventBlock']>

export type LedgerAgent = ListLedgerAgentsQuery['agents'][number]
export type LedgerAgentDetail = NonNullable<GetLedgerAgentQuery['agent']>

export type LedgerReportingTaxonomy = NonNullable<
  GetLedgerReportingTaxonomyQuery['reportingTaxonomy']
>
export type LedgerTaxonomyList = NonNullable<ListLedgerTaxonomiesQuery['taxonomies']>
export type LedgerTaxonomy = LedgerTaxonomyList['taxonomies'][number]

export type LedgerElementList = NonNullable<ListLedgerElementsQuery['elements']>
export type LedgerElement = LedgerElementList['elements'][number]
export type LedgerMappingCandidate = MappingCandidatesQuery['mappingCandidates'][number]
export type LedgerFlowCandidate = FlowCandidatesQuery['flowCandidates'][number]
export type LedgerClassificationStats = NonNullable<ClassificationStatsQuery['classificationStats']>
export type LedgerClassificationSourceStats = LedgerClassificationStats['bySource'][number]
export type LedgerUnmappedElement = ListLedgerUnmappedElementsQuery['unmappedElements'][number]

export type LedgerAgedBalances = AgedReceivablesQuery['agedReceivables']
export type LedgerAgingBuckets = LedgerAgedBalances['buckets']
export type LedgerAgedAgentRow = LedgerAgedBalances['agents'][number]
export type LedgerControlTieOut = LedgerAgedBalances['tieOuts'][number]
export type LedgerIntercompanyPair = LedgerAgedBalances['pairs'][number]
export type LedgerOpenItem = OpenItemsForAgentQuery['openItemsForAgent'][number]
export type LedgerDischargeCandidates = NonNullable<DischargeCandidatesQuery['dischargeCandidates']>

export type LedgerDimensionList = NonNullable<ListLedgerDimensionsQuery['dimensions']>
export type LedgerDimension = LedgerDimensionList['dimensions'][number]
/** `receivables` (invoices) or `payables` (bills). */
export type LedgerOpenItemKind = 'receivables' | 'payables'

export type LedgerStructureList = NonNullable<ListLedgerStructuresQuery['structures']>
export type LedgerStructure = LedgerStructureList['structures'][number]

export type LedgerMappingList = NonNullable<ListLedgerMappingsQuery['mappings']>
export type LedgerMappingInfo = LedgerMappingList['structures'][number]
export type LedgerMapping = NonNullable<GetLedgerMappingQuery['mapping']>
export type LedgerMappingCoverage = NonNullable<GetLedgerMappingCoverageQuery['mappingCoverage']>

export type InformationBlock = NonNullable<GetInformationBlockQuery['informationBlock']>
export type InformationBlockList = ListInformationBlocksQuery['informationBlocks']
export type InformationBlockSummaryList =
  ListInformationBlockSummariesQuery['informationBlockSummaries']
export type InformationBlockElement = InformationBlock['elements'][number]
export type InformationBlockConnection = InformationBlock['connections'][number]
export type InformationBlockFact = InformationBlock['facts'][number]

export type LedgerPeriodCloseStatus = NonNullable<
  GetLedgerPeriodCloseStatusQuery['periodCloseStatus']
>
export type LedgerPeriodCloseItem = LedgerPeriodCloseStatus['schedules'][number]
export type LedgerPeriodDrafts = NonNullable<GetLedgerPeriodDraftsQuery['periodDrafts']>
export type LedgerDraftEntry = LedgerPeriodDrafts['drafts'][number]
export type LedgerDraftLineItem = LedgerDraftEntry['lineItems'][number]

export type LedgerClosingBookStructures = NonNullable<
  GetLedgerClosingBookStructuresQuery['closingBookStructures']
>

export type LedgerFiscalCalendar = NonNullable<GetLedgerFiscalCalendarQuery['fiscalCalendar']>
/** One node of the industry classification — `listIndustries()` row. */
export type LedgerIndustry = ListIndustriesQuery['industries'][number]

/** A shipped chart-of-accounts template — `listChartTemplates()` row. */
export type LedgerChartTemplate = ListChartTemplatesQuery['chartTemplates'][number]
export type LedgerFiscalPeriod = LedgerFiscalCalendar['periods'][number]

/** Every reconciliation block's standing for one period. */
export type LedgerReconciliationList = NonNullable<
  ListLedgerReconciliationsQuery['reconciliations']
>
/** One reconciliation block's standing for a period. */
export type LedgerReconciliation = LedgerReconciliationList['reconciliations'][number]
/** One account: the ledger's balance, the independent balance, the difference. */
export type LedgerReconciliationRow = LedgerReconciliation['differences'][number]
/** One part of an account's independent balance: a schedule, or a statement. */
export type LedgerReconciliationComponent = LedgerReconciliation['components'][number]

/** A statement carried to the period's last day by the bank feed's own lines. */
export type LedgerReconciliationRollForward = NonNullable<LedgerReconciliation['rollForward']>

/** How often an account's statement is issued. */
export type StatementCycle = 'monthly' | 'quarterly' | 'annual'

// Reports + publish lists + statements
export type Report = NonNullable<GetLedgerReportQuery['report']>
export type ReportPackage = NonNullable<GetLedgerReportPackageQuery['reportPackage']>
export type ReportPackageItem = ReportPackage['items'][number]
// A report's block renders through the same viewers as a read block, so its
// selection must keep pace with the information-block documents.
type AssertTrue<T extends true> = T
// eslint-disable-next-line @typescript-eslint/no-unused-vars
type ReportBlockIsInformationBlock = AssertTrue<
  ReportPackageItem['block'] extends InformationBlock ? true : false
>
type ReportListRow = NonNullable<ListLedgerReportsQuery['reports']>['reports'][number]
/**
 * One report in a list. `structures` is always an array: the report's
 * sections when the list was asked for them (`structures: true`), else empty.
 */
export type ReportListItem = Omit<ReportListRow, 'structures'> & {
  structures: NonNullable<ReportListRow['structures']>
}
export type StatementData = NonNullable<GetLedgerStatementQuery['statement']>
export type StatementPeriod = StatementData['periods'][number]
export type StatementRow = StatementData['rows'][number]

export type PublishList = NonNullable<
  ListLedgerPublishListsQuery['publishLists']
>['publishLists'][number]
export type PublishListDetail = NonNullable<GetLedgerPublishListQuery['publishList']>
export type PublishListMember = PublishListDetail['members'][number]

export type BlockedSourceGraph = NonNullable<
  ListLedgerBlockedSourceGraphsQuery['blockedSourceGraphs']
>['blockedSourceGraphs'][number]

/** One delivery of a report to a recipient graph, with its revocation state. */
export type ReportShare = NonNullable<
  ListLedgerReportSharesQuery['reportShares']
>['reportShares'][number]

/**
 * The outside owners' share of a member's result for one month, in cents:
 * the pro-rata figure its ownership gives (`proRataAmount`), the override if
 * one is set, and the share the consolidating entries use
 * (`effectiveAmount`).
 */
export type LedgerAllocationShare = NonNullable<GetLedgerAllocationShareQuery['allocationShare']>

/** A member's allocation override for one month. */
export type LedgerAllocationOverride = NonNullable<
  ListLedgerAllocationOverridesQuery['allocationOverrides']
>['overrides'][number]

/**
 * A rule that turns a matching event into GL rows. `awaitingApproval` marks
 * an AI client's suggestion, which takes no part in matching until a person
 * approves it with `updateEventHandler(..., { approve: true,
 * expected_updated_at })`, naming the `updatedAt` they reviewed.
 */
export type LedgerEventHandler = NonNullable<
  ListLedgerEventHandlersQuery['eventHandlers']
>['eventHandlers'][number]

/**
 * Presigned-URL response for a Report bundle download.
 *
 * Returned by ``LedgerClient.getReportDownloadUrl`` — the
 * ``downloadUrl`` is a time-limited URL that streams the
 * serialization artifact directly from object storage. Browser
 * callers typically follow the URL via ``window.location.href`` or
 * an anchor element to trigger the file download.
 */
export interface ReportBundleDownloadResponse {
  /** Presigned URL that streams the bundle directly from S3. */
  downloadUrl: string
  /** ISO-8601 UTC instant at which the presigned URL stops working. */
  expiresAt: string
  /** MIME type of the artifact behind the URL. */
  contentType: string
  /** Serialization flavor — ``tavi``, ``holon-jsonld``, ``holon-jsonld-lineage``, ``databook``, ``workbook`` or ``xbrl-2.1``. */
  format: string
  /** Bundle generation number stamped on the Report. */
  generationCount: number
}

export interface PeriodSpecInput {
  start: string
  end: string
  label: string
}

export interface CreateReportOptions {
  name: string
  mappingId: string
  periodStart: string
  periodEnd: string
  taxonomyId?: string
  periodType?: string
  comparative?: boolean
  periods?: PeriodSpecInput[]
  /**
   * The entity the report is for. Omit for the entity whose chart
   * `mappingId` maps from; named alongside another entity's mapping, the
   * server refuses it.
   */
  entityId?: string | null
}

// ── Write result shapes (envelope.result payloads) ─────────────────────
//
// Backend Pydantic models serialize these write results in snake_case.
// The facade converts to camelCase where the result is meaningful to
// consumers; for simple ack/ack-with-id payloads we keep the raw shape.

/** Snake-case shape returned in envelope.result for fiscal calendar writes. */
interface RawObligationDetail {
  event_id: string
  schedule_id?: string | null
  schedule_name?: string | null
  period: string
}

interface RawFiscalCalendar {
  graph_id: string
  entity_id?: string | null
  fiscal_year_start_month: number
  closed_through: string | null
  close_target: string | null
  gap_periods: number
  catch_up_sequence: string[]
  closeable_now: boolean
  blockers: string[]
  // Detail for actionable blockers — the API populates each only when its
  // corresponding code is in `blockers`, so a caller can name which
  // schedules hold the close rather than just that something does.
  pending_obligation_count?: number
  pending_obligation_sample?: RawObligationDetail[]
  earliest_pending_period?: string | null
  stranded_obligation_count?: number
  stranded_obligation_sample?: RawObligationDetail[]
  sync_stale_days?: number | null
  reconciling_item_count?: number
  reconciling_item_sample?: string[]
  unposted_source_event_count?: number
  unposted_source_event_sample?: string[]
  unreconciled_account_count?: number
  unreconciled_account_sample?: string[]
  schedule_mismatch_count?: number
  schedule_mismatch_sample?: string[]
  unmapped_account_count?: number
  unmapped_account_sample?: string[]
  held_bank_line_count?: number
  held_bank_line_sample?: string[]
  settlement_off_account_count?: number
  settlement_off_account_sample?: string[]
  group_open_entities?: string[]
  group_pending_adjustments?: string[]
  group_unexplained?: string[]
  group_not_footing?: string[]
  last_close_at: string | null
  initialized_at: string | null
  last_sync_at: string | null
  periods: Array<{
    name: string
    start_date: string
    end_date: string
    status: string
    closed_at: string | null
  }>
}

interface RawInitializeLedgerResult {
  fiscal_calendar: RawFiscalCalendar
  periods_created: number
  warnings: string[]
}

interface RawClosePeriodResult {
  period: string
  entries_posted: number
  entries_published_to_qb?: number
  entries_posted_locally?: number
  target_auto_advanced: boolean
  fiscal_calendar: RawFiscalCalendar
  // Auto-run rules on close. `null` when no schedules with facts
  // in the period had rules attached. Otherwise a status-keyed tally.
  rule_summary?: Record<string, number> | null
  // ids of schedule Structures whose rules were evaluated during the
  // close. Empty when `rule_summary` is null.
  evaluated_structure_ids?: string[]
  statements_stamped?: boolean
  statement_stamp_note?: string | null
  stamped_statement_sets?: Record<string, string>
  statement_rule_summary?: Record<string, number> | null
  shadow?: boolean
  entries_shadowed?: number
  gate_findings?: string[]
  gate_finding_counts?: Record<string, number>
}

interface RawScheduleCreatedResult {
  structure_id: string
  name: string
  taxonomy_id: string
  total_periods: number
  total_facts: number
  // Populated when create_schedule (or update_schedule on a
  // template change) re-runs the rule engine. Otherwise null.
  rule_summary?: Record<string, number> | null
  schedule_created_event_id?: string | null
  pending_event_count?: number
  warnings?: string[]
}

export interface InitializeLedgerResult {
  fiscalCalendar: LedgerFiscalCalendar
  periodsCreated: number
  warnings: string[]
}

export interface ClosePeriodResult {
  period: string
  /**
   * Total drafts the close moved to posted, across both post paths. A close
   * that published everything to QuickBooks used to report 0 here, because
   * the pre-publish step promotes each draft before the local bulk
   * transition counts it; both paths are summed now.
   */
  entriesPosted: number
  /** Drafts published to QuickBooks by the close's pre-publish step. */
  entriesPublishedToQb: number
  /** Drafts posted by the local bulk transition (never reach QuickBooks). */
  entriesPostedLocally: number
  targetAutoAdvanced: boolean
  fiscalCalendar: LedgerFiscalCalendar
  /**
   * Aggregated rule-eval outcome across every schedule Structure
   * with facts in the closed period. Keys: `pass` / `fail` / `error` /
   * `skipped`. `null` when no schedules had facts in the period.
   */
  ruleSummary: Record<string, number> | null
  /** ids of schedule Structures whose rules were evaluated. */
  evaluatedStructureIds: string[]
  /** Whether the close stamped the period's canonical statement FactSets. */
  statementsStamped: boolean
  /**
   * Why statements were not stamped, when `statementsStamped` is false:
   * `no_coa_mapping` | `no_entity` | `no_statement_structures` | `no_taxonomy`.
   */
  statementStampNote: string | null
  /** structure id -> FactSet id for each statement FactSet the close stamped. */
  stampedStatementSets: Record<string, string>
  /** Statement-rule outcome across the stamped structures; `null` when none ran. */
  statementRuleSummary: Record<string, number> | null
  /**
   * True when the close ran in shadow (the QuickBooks connection's write
   * policy is `shadow`): nothing posted or reached QuickBooks, the drafts in
   * the window were shadowed, and the gates that would have blocked the close
   * are in `gateFindings`.
   */
  shadow: boolean
  /** Drafts a shadow close took as expectations instead of posting; 0 outside shadow. */
  entriesShadowed: number
  /** Blocker codes a shadow close recorded instead of enforcing; empty outside shadow. */
  gateFindings: string[]
  /** Each finding's size: days stale for `sync_stale`, a count for the rest. */
  gateFindingCounts: Record<string, number>
}

/**
 * Result of `createSchedule`.
 *
 * Deliberately narrower than {@link ScheduleCreated}: `create-information-block`
 * returns an InformationBlockEnvelope, which carries no period/rule rollup.
 * This method previously advertised `totalPeriods` / `ruleSummary` and decoded
 * a `structure_id` that isn't on the wire, so every one of those fields —
 * including `structureId` — read `undefined` at runtime. Use
 * {@link LedgerClient.rebuildSchedule} when you need the rebuild summary.
 */
export interface ScheduleBlockCreated {
  /** The created block's id, which is the structure id. */
  structureId: string
  name: string
  /** Null when the created block carries no taxonomy association. */
  taxonomyId: string | null
  /** Fact count on the created block; null when the response omitted facts. */
  totalFacts: number | null
}

export interface ScheduleCreated {
  structureId: string
  name: string
  taxonomyId: string
  totalPeriods: number
  totalFacts: number
  /**
   * Populated when create_schedule (or update_schedule on a
   * template change) re-runs the rule engine. Keys: `pass` / `fail` /
   * `error` / `skipped`. `null` when no rules were re-evaluated.
   */
  ruleSummary: Record<string, number> | null
  /** The `schedule_created` event the write recorded, when it recorded one. */
  scheduleCreatedEventId: string | null
  /** Pending events the schedule now carries, one per period materialized. */
  pendingEventCount: number
  /**
   * What the write went ahead with that deserves a look: another active
   * schedule posting to the same accounts over the same months.
   */
  warnings: string[]
}

export type LedgerEntryType = 'standard' | 'adjusting' | 'closing' | 'reversing'

// ── Caller-facing option interfaces ────────────────────────────────────

export interface InitializeLedgerOptions {
  /** The entity whose calendar is seeded. Omitted: the group parent. */
  entityId?: string | null
  closedThrough?: string | null
  fiscalYearStartMonth?: number
  earliestDataPeriod?: string | null
  autoSeedSchedules?: boolean
  note?: string | null
}

/** A shipped chart template key — the `key` of a `listChartTemplates()` row. */
export type ChartTemplateKey = InitializeChartOfAccountsRequest['template']

export interface InitializeChartOfAccountsOptions {
  /** The entity the chart belongs to. Omitted: the group parent. */
  entityId?: string | null
  /**
   * Legal form for the equity mapping: `corporation`, `llc` or `partnership`.
   * Defaults to the graph's primary entity, then to corporation.
   */
  entityType?: string | null
  /** Chart display name. Defaults to 'Chart of Accounts'. */
  name?: string | null
}

export interface InitializeChartOfAccountsResult {
  taxonomyId: string
  name: string
  template: ChartTemplateKey
  /** Legal form the equity rows were mapped for. */
  entityType: string
  elementsCreated: number
  mappingsCreated: number
  /** Frameworks the chart was mapped into (rs-gaap today). */
  frameworks: string[]
  /** Targets that did not resolve, or a framework this graph does not carry. Never fatal. */
  unresolved: string[]
}

/**
 * Which of the graph's entities a call is about. Omitted, it is the group
 * parent: the entity the graph's own source connection books for. Every
 * graph has one; a graph with subsidiaries has more, and each keeps its own
 * books, chart and calendar.
 */
export interface EntityScopeOptions {
  entityId?: string | null
}

export interface ChangeCalendarStartOptions extends EntityScopeOptions {
  note?: string | null
}

/** The calendar after its start moved, and how many months that opened or removed. */
export interface ChangeCalendarStartResult {
  fiscalCalendar: LedgerFiscalCalendar
  periodsCreated: number
  periodsRemoved: number
}

export interface ClosePeriodOptions extends EntityScopeOptions {
  note?: string | null
  allowStaleSync?: boolean
  /**
   * Close despite matured obligations that were never drafted, knowingly
   * omitting those adjusting entries. Prefer re-running promotion with
   * handler dispatch, or voiding the obligations. The override is recorded
   * in the close audit note.
   */
  allowStrandedObligations?: boolean
  /**
   * Close despite a reconciliation the close waits on that is not
   * reconciled for the period, or was never compared for it. Prefer
   * `refreshReconciliations` and clearing what it reports. The override is
   * recorded in the close audit note. Also lifts a schedule difference.
   */
  allowUnreconciledAccounts?: boolean
  /**
   * Close despite an account that differs from what its schedules say (a
   * balance that predates them, say). Lifts that alone: every
   * reconciliation is still required, where `allowUnreconciledAccounts`
   * lifts both. The override is recorded in the close audit note.
   */
  allowScheduleMismatches?: boolean
  /**
   * On the consolidation entity, whose close is the group's: close despite a
   * residual or intercompany disagreement left unexplained. Its difference
   * stays in the consolidated statements and each item is named in the
   * close audit note.
   */
  allowUnexplainedResiduals?: boolean
  /**
   * Close despite posted events whose source payload changed afterwards and
   * that nobody has decided on. Prefer `resolveReconcilingItem` on each.
   * The override is recorded in the close audit note.
   */
  allowReconcilingItems?: boolean
  /**
   * Close despite source events dated in the period that were never
   * committed; once it closes they cannot post into it. Prefer committing
   * or voiding each. The override is recorded in the close audit note.
   */
  allowUnpostedSourceEvents?: boolean
  /**
   * Close despite bank lines a sync held out of an earlier, closed month.
   * Each is recorded as decided and none posts; reopening that month gives
   * them back instead. The override is recorded in the close audit note.
   */
  allowHeldBankLines?: boolean
}

/** Which reconciliation check to run. */
export type ReconciliationMethod = NonNullable<PreviewReconciliationsRequest['method']>

export interface PreviewReconciliationsOptions extends EntityScopeOptions {
  /** Defaults to `source_ledger`, which needs a connected QuickBooks ledger. */
  method?: ReconciliationMethod
  /** Also return the accounts that tie. */
  includeTied?: boolean
}

/** One comparison of the ledger with something outside it. Nothing is recorded. */
export interface LedgerReconciliationPreview {
  period: string
  asOf: string
  fiscalYearStart: string
  method: string
  source: string
  reportBasis: string | null
  lastSyncAt: string | null
  accountsCompared: number
  accountsTied: number
  accountsDifferent: number
  /** Sum of the absolute differences across accounts, not a net figure. */
  totalDifference: number
  /** Accounts that do not tie, largest first; tied ones follow with `includeTied`. */
  rows: LedgerReconciliationRow[]
  notes: string[]
}

export interface RecordStatementBalanceInput {
  /** The balance-sheet account the statement is for. */
  elementId: string
  /** The subsidiary whose account it is; omitted, the group parent. */
  entityId?: string | null
  /** The statement's ending date, as YYYY-MM-DD. */
  asOf: string
  /**
   * The ending balance as the statement shows it: a positive number in the
   * account's normal direction (money in a bank account, or the amount owed
   * on a loan or a card).
   */
  balance: number
  /** The statement itself, as a document already on the graph. */
  documentId?: string | null
  note?: string | null
}

/** Policy fields to change; an omitted field keeps its value. */
export interface ReconciliationPolicyChanges {
  requiredForClose?: boolean
  materiality?: number
  reviewRequired?: boolean
  separateReviewer?: boolean
  /** Statement reconciliations only: how often the statement is issued. */
  statementCycle?: StatementCycle
}

export interface LedgerReconciliationPolicy {
  structureId: string
  requiredForClose: boolean
  materiality: number
  reviewRequired: boolean
  separateReviewer: boolean
  /** Statement reconciliations only; null for any other. */
  statementCycle: StatementCycle | null
}

export type ScheduleMethod = 'straight_line' | 'custom' | 'effective_interest'
/** The columns of a loan schedule's amortization table a leg can post. */
export type ScheduleCurveColumn = 'interest' | 'interest_paid' | 'principal' | 'payment'
export type ScheduleDayCount = '30/360' | 'actual/365' | 'actual/360'
export type SchedulePaymentFrequency = 'monthly' | 'quarterly' | 'annual' | 'at_maturity'

/** One line of the entry a loan schedule drafts each period. */
export interface ScheduleLeg {
  elementId: string
  side: 'debit' | 'credit'
  /**
   * The amortization-table column the line takes each period: `interest`
   * (accrued in the period), `interest_paid` (accrued interest settled by
   * the period's payment), `principal` (principal repaid), `payment`
   * (interest_paid + principal).
   */
  amountSource: ScheduleCurveColumn
}

/** The terms a loan schedule's amortization table is computed from. */
export interface LoanTerms {
  /** Principal drawn, in cents. */
  principal: number
  /** Annual interest rate as a fraction: 0.099 for 9.9%. */
  annualRate: number
  /** The day the principal was drawn (YYYY-MM-DD); falls in the schedule's first month. */
  startDate: string
  /** `30/360` (default), `actual/365`, or `actual/360` (the usual bank line of credit). */
  dayCount?: ScheduleDayCount
  /** How often a payment falls due, applied at the end of the month it falls in. Default monthly. */
  paymentFrequency?: SchedulePaymentFrequency
  /** The first payment's date. Omit for one frequency after the schedule's first month. */
  firstPaymentDate?: string | null
  /**
   * Each scheduled payment in cents, interest included. Omit for the level
   * payment that retires the principal by `maturityDate`, or for the accrued
   * interest when `interestOnly`.
   */
  paymentAmount?: number | null
  /** Payments settle interest only; the principal is due at maturity. */
  interestOnly?: boolean
  /**
   * When the remaining principal is due: repaid in that month, the
   * schedule's last. Omit for a line of credit with no maturity, whose
   * balance carries past the schedule.
   */
  maturityDate?: string | null
  /** Interest is added to the note (a PIK note) rather than accrued apart. */
  capitalizeInterest?: boolean
  /**
   * The liability account the principal is carried in. The schedule states
   * its balance each period, which the schedule reconciliation compares
   * with the ledger.
   */
  noteElementId: string
  /**
   * A current-liability account for the principal due within twelve
   * months. When set, each period's entry also reclasses between it and
   * the note so it holds the next twelve months' principal.
   */
  currentPortionElementId?: string | null
}

export interface ScheduleEntryTemplate {
  /** The account debited: a straight-line or custom schedule's debit; a loan's interest debit leg. */
  debitElementId: string
  /** The account credited: the pair's credit; one of a loan's credit legs. */
  creditElementId: string
  entryType?: LedgerEntryType
  memoTemplate?: string
  /** Auto-generate a reversing entry on the first day of the next period. */
  autoReverse?: boolean
  /** The management dimension members every drafted entry carries, one per axis. */
  dimensionIds?: string[]
  /**
   * The lines of a loan schedule's entry (`method: 'effective_interest'`
   * only), each taking one column of the amortization table; each period's
   * lines must balance. Accrue and pay through the bank: debit Interest
   * Expense and credit Accrued Interest, both `interest`. The schedule
   * settles the payment itself: debit the note `principal`, debit Interest
   * Expense `interest`, credit cash or a due-to `payment`.
   */
  legs?: ScheduleLeg[]
}

export interface ScheduleMetadata {
  /**
   * `straight_line` (default) spreads `monthlyAmount` over the months, the
   * last absorbing rounding; `custom` takes `periodicAmounts`;
   * `effective_interest` is a loan computed from `loanTerms`.
   */
  method?: ScheduleMethod | (string & {})
  /** Cost basis in cents. */
  originalAmount?: number
  /** Salvage value in cents; the schedule expenses `originalAmount` less this. */
  residualValue?: number
  usefulLifeMonths?: number
  /** Balance-sheet asset element for net book value. */
  assetElementId?: string
  /**
   * The day the cost went on the books (YYYY-MM-DD), when that is before
   * the schedule's first period. The schedule reconciliation carries the
   * cost from that day.
   */
  bookedOn?: string
  /**
   * `custom` only: one cents value per month, non-negative, summing to
   * `originalAmount` less `residualValue`.
   */
  periodicAmounts?: number[]
  /** `effective_interest` only. */
  loanTerms?: LoanTerms
}

/**
 * A schedule's definition: what `createSchedule` and `previewSchedule`
 * take, and what `rebuildSchedule` saves back.
 */
export interface CreateScheduleOptions {
  name: string
  elementIds: string[]
  periodStart: string
  periodEnd: string
  /**
   * Monthly amount in cents. Required for a straight-line schedule; a
   * custom or loan schedule takes its amounts from its curve.
   */
  monthlyAmount?: number
  entryTemplate: ScheduleEntryTemplate
  taxonomyId?: string
  scheduleMetadata?: ScheduleMetadata
  /** The entity whose books the schedule belongs to. Omit for the group parent. */
  entityId?: string | null
  /**
   * Onboarding watermark: months ending on or before it are history the
   * schedule records but never drafts. Defaults to the calendar's
   * closed-through month.
   */
  closedThrough?: string
}

export interface PreviewScheduleOptions extends CreateScheduleOptions {
  /** The schedule this definition would replace, when editing or recreating one. */
  replacesStructureId?: string | null
}

export interface RebuildScheduleOptions {
  idempotencyKey?: string
  periodStart?: string
  periodEnd?: string
  monthlyAmount?: number
  /** A new entry template, replacing the stored one whole. */
  entryTemplate?: ScheduleEntryTemplate
  /** The schedule_metadata fields to change; the rest keep their stored values. */
  scheduleMetadata?: ScheduleMetadata
}

/** One period of a previewed schedule: the balance it carries, and what moves it. */
export interface ScheduleRollForwardPeriod {
  periodStart: string
  periodEnd: string
  opening: number
  /** What the period recognizes: the entry's debit amount. */
  amount: number
  closing: number
  /** `historical` for a month already in the books' history; `in_scope` for one a close drafts. */
  scope: 'historical' | 'in_scope'
  /** Loan schedules only. */
  interest: number | null
  payment: number | null
  principal: number | null
  currentPortion: number | null
}

/** What an existing schedule's entries mean for replacing it. */
export interface ScheduleReplacement {
  structureId: string
  name: string
  postedEntryCount: number
  /** The months (YYYY-MM) its posted entries are in. */
  postedPeriods: string[]
  draftEntryCount: number
  /** `rebuild` while nothing has posted; `terminate_and_succeed` once an entry has. */
  path: 'rebuild' | 'terminate_and_succeed'
}

/** Result of `previewSchedule`: a generated schedule nobody kept. */
export interface SchedulePreview {
  /**
   * The envelope create would leave, in the operation's own snake_case
   * shape; its ids are provisional. `artifact.mechanics` reads the
   * definition back.
   */
  envelope: InformationBlockEnvelope
  rollForward: ScheduleRollForwardPeriod[]
  /** Another active schedule already posting the same accounts over the same months. */
  warnings: string[]
  replaces: ScheduleReplacement | null
}

const toScheduleLeg = (leg: ScheduleLeg) => ({
  element_id: leg.elementId,
  side: leg.side,
  amount_source: leg.amountSource,
})

const toEntryTemplate = (template: ScheduleEntryTemplate): EntryTemplateRequest => ({
  debit_element_id: template.debitElementId,
  credit_element_id: template.creditElementId,
  entry_type: template.entryType,
  memo_template: template.memoTemplate,
  auto_reverse: template.autoReverse,
  dimension_ids: template.dimensionIds,
  legs: template.legs?.map(toScheduleLeg),
})

const toLoanTerms = (terms: LoanTerms): LoanTermsRequest => ({
  principal: terms.principal,
  annual_rate: terms.annualRate,
  start_date: terms.startDate,
  day_count: terms.dayCount,
  payment_frequency: terms.paymentFrequency,
  first_payment_date: terms.firstPaymentDate,
  payment_amount: terms.paymentAmount,
  interest_only: terms.interestOnly,
  maturity_date: terms.maturityDate,
  capitalize_interest: terms.capitalizeInterest,
  note_element_id: terms.noteElementId,
  current_portion_element_id: terms.currentPortionElementId,
})

const toScheduleMetadata = (metadata: ScheduleMetadata): ScheduleMetadataRequest => ({
  method: metadata.method,
  original_amount: metadata.originalAmount,
  residual_value: metadata.residualValue,
  useful_life_months: metadata.usefulLifeMonths,
  asset_element_id: metadata.assetElementId,
  booked_on: metadata.bookedOn,
  periodic_amounts: metadata.periodicAmounts,
  loan_terms: metadata.loanTerms ? toLoanTerms(metadata.loanTerms) : undefined,
})

/** The definition as the schedule operations take it. */
const toScheduleDefinition = (options: CreateScheduleOptions): CreateScheduleArm['payload'] => ({
  name: options.name,
  element_ids: options.elementIds,
  period_start: options.periodStart,
  period_end: options.periodEnd,
  monthly_amount: options.monthlyAmount,
  entry_template: toEntryTemplate(options.entryTemplate),
  taxonomy_id: options.taxonomyId,
  ...(options.entityId ? { entity_id: options.entityId } : {}),
  closed_through: options.closedThrough,
  schedule_metadata: options.scheduleMetadata
    ? toScheduleMetadata(options.scheduleMetadata)
    : undefined,
})

export interface JournalEntryLineItem {
  elementId: string
  debitAmount?: number
  creditAmount?: number
  description?: string | null
  /**
   * The cash flow row this line's cash belongs to (a `qname` from
   * `getFlowCandidates`). Only for a loan drawn or repaid, capital put in
   * or taken out, an asset bought or sold; omitted, the account's default
   * flow applies. A flow on one side of the entry tags the untagged lines
   * on the other. Refused when it is not a row of the entity's statement.
   */
  flowQname?: string | null
}

export interface CreateJournalEntryOptions {
  postingDate: string
  memo: string
  lineItems: JournalEntryLineItem[]
  type?: LedgerEntryType
  status?: 'draft' | 'posted'
  transactionId?: string | null
  /**
   * Who fired the event. Defaults to `'manual'` (user-initiated journal
   * entry). Otherwise `system`, `schedule`, a connected provider's name
   * (e.g. `quickbooks`), or a source name registered through an `external`
   * connection; the server validates it against the graph's connections.
   */
  source?: string
  idempotencyKey?: string | null
  /** The entity whose books the entry goes into. Omitted: the group parent. */
  entityId?: string | null
  /**
   * A consolidating entry in the group's consolidation entity: what it
   * adjusts. Only that entity's books take one; the consolidation engine
   * counts a tagged entry toward what it already holds, so an elimination
   * posted by hand is not proposed again.
   */
  adjustmentKind?: AdjustmentKind | null
  /**
   * The entity whose figures a consolidating entry adjusts. Required with
   * every `adjustmentKind` but `manual`.
   */
  adjustsEntityId?: string | null
  /**
   * Overrides the source-based write-back default: `false` keeps the entry
   * local, `true` publishes it to the source. Omitted: follow `source`.
   */
  publishToSource?: boolean
  /**
   * The reconciling items this entry settles. Each is acknowledged against
   * it, so none is caught up a second time. Pass a bare event id, or the
   * preview's `drift_detected_at` as `expectedDriftDetectedAt` to have the
   * entry refused if the item was flagged again since.
   */
  resolvesReconcilingItems?: Array<string | SettledReconcilingItem>
}

/** A reconciling item a journal entry settles, pinned to its preview. */
export interface SettledReconcilingItem {
  eventId: string
  expectedDriftDetectedAt?: string | null
}

/** What a consolidating entry adjusts. */
export type AdjustmentKind = ConsolidationProposal['adjustment_kind']

// ── Client ──────────────────────────────────────────────────────────────

interface LedgerClientConfig {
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

export class LedgerClient {
  private config: LedgerClientConfig

  /**
   * Per-graph GraphQL client cache. The first call for a given graph
   * creates a `GraphQLClient` bound to `/extensions/{graph_id}/graphql`;
   * subsequent calls reuse it.
   */
  private gql: GraphQLClientCache

  constructor(config: LedgerClientConfig) {
    this.config = config
    this.gql = new GraphQLClientCache(config)
  }

  // ── Entity ──────────────────────────────────────────────────────────

  /**
   * Get an entity of this graph: the group parent, or the one `entityId`
   * names. Returns null when the ledger has no entity yet.
   */
  async getEntity(graphId: string, options?: EntityScopeOptions): Promise<LedgerEntity | null> {
    return this.gqlQuery(
      graphId,
      GetLedgerEntityDocument,
      { entityId: options?.entityId ?? null },
      'Get entity',
      (data) => data.entity
    )
  }

  /**
   * List the graph's entities, optionally filtered by source system. The
   * group parent is the row with `isParent`; a subsidiary names its
   * `parentEntityId` and may carry an `ownershipPct`.
   */
  async listEntities(
    graphId: string,
    options?: { source?: string }
  ): Promise<LedgerEntitySummary[]> {
    return this.gqlQuery(
      graphId,
      ListLedgerEntitiesDocument,
      { source: options?.source ?? null },
      'List entities',
      (data) => data.entities
    )
  }

  /**
   * Update the entity for this graph. Only non-null fields are applied.
   * Returns the updated entity.
   */
  async updateEntity(graphId: string, updates: UpdateEntityRequest): Promise<LedgerEntity> {
    const envelope = await this.callOperation('Update entity', (o) =>
      updateEntity({ ...o, path: { graph_id: graphId }, body: updates })
    )
    // The REST envelope carries LedgerEntityResponse (snake_case); LedgerEntity
    // is the GraphQL camelCase shape that getEntity returns. The old
    // `as unknown as` cast asserted one was the other, so every multi-word
    // field — parentEntityId, isParent, legalName, entityType … — read
    // `undefined` on the object handed back after a save. Map instead, so the
    // declared return type is true and updateEntity stays interchangeable with
    // getEntity.
    const raw = this.requireResult('Update entity', envelope.result)
    return entityResponseToCamel(raw)
  }

  /**
   * Create an entity in this graph. A graph's first entity becomes the group
   * parent; every later one is a subsidiary of the parent unless
   * `parent_entity_id` names another entity. The `ticker` prefixes the
   * entity's account names and is unique in the graph (derived from the
   * name's initials when omitted). Returns the entity in the shape
   * `getEntity` returns.
   */
  async createEntity(graphId: string, body: CreateEntityRequest): Promise<LedgerEntity> {
    const envelope = await this.callOperation('Create entity', (o) =>
      createEntity({ ...o, path: { graph_id: graphId }, body })
    )
    const raw = this.requireResult('Create entity', envelope.result)
    return entityResponseToCamel(raw)
  }

  /**
   * The industry classification an entity's `industry` is chosen from: every
   * node, parents before children. The same list for every graph. Pass a
   * node's `id` as `industry` to `createEntity` or `updateEntity`, at any
   * level; an unknown value is refused with the closest ids.
   */
  async listIndustries(graphId: string): Promise<LedgerIndustry[]> {
    return this.gqlQuery(
      graphId,
      ListIndustriesDocument,
      undefined,
      'List industries',
      (data) => data.industries
    )
  }

  // ── Summary ────────────────────────────────────────────────────────

  /** Ledger rollup counts + QB sync metadata. */
  async getSummary(graphId: string, options?: EntityScopeOptions): Promise<LedgerSummary | null> {
    return this.gqlQuery(
      graphId,
      GetLedgerSummaryDocument,
      { entityId: options?.entityId ?? null },
      'Get summary',
      (data) => data.summary
    )
  }

  // ── Accounts (Chart of Accounts) ───────────────────────────────────

  /** List CoA accounts with optional filters and pagination. */
  async listAccounts(
    graphId: string,
    options?: {
      classification?: string
      isActive?: boolean
      limit?: number
      offset?: number
      entityId?: string | null
    }
  ): Promise<LedgerAccountList | null> {
    return this.gqlQuery(
      graphId,
      ListLedgerAccountsDocument,
      {
        classification: options?.classification ?? null,
        isActive: options?.isActive ?? null,
        limit: options?.limit ?? 100,
        offset: options?.offset ?? 0,
        entityId: options?.entityId ?? null,
      },
      'List accounts',
      (data) => data.accounts
    )
  }

  /** Hierarchical Chart of Accounts (up to 4 levels deep). */
  async getAccountTree(
    graphId: string,
    options?: EntityScopeOptions
  ): Promise<LedgerAccountTree | null> {
    return this.gqlQuery(
      graphId,
      GetLedgerAccountTreeDocument,
      { entityId: options?.entityId ?? null },
      'Get account tree',
      (data) => data.accountTree
    )
  }

  /** Accounts rolled up to reporting concepts via a mapping structure. */
  async getAccountRollups(
    graphId: string,
    options?: { mappingId?: string; startDate?: string; endDate?: string; entityId?: string | null }
  ): Promise<LedgerAccountRollups | null> {
    return this.gqlQuery(
      graphId,
      GetLedgerAccountRollupsDocument,
      {
        mappingId: options?.mappingId ?? null,
        startDate: options?.startDate ?? null,
        endDate: options?.endDate ?? null,
        entityId: options?.entityId ?? null,
      },
      'Get account rollups',
      (data) => data.accountRollups
    )
  }

  // ── Bank accounts ─────────────────────────────────────────────────────

  /**
   * The group's bank and card accounts: every chart account a feed books to,
   * or that a source system types as a bank or card account, with the entity
   * whose chart it is in (`entityId`, the books its lines go into), what
   * writes to it (`source`: a feed provider, `quickbooks`, or null for an
   * account kept by hand) and the connection's status and last sync. Pass
   * `entityId` for one entity's accounts; omit it for the whole group.
   */
  async listBankAccounts(
    graphId: string,
    options?: EntityScopeOptions
  ): Promise<LedgerBankAccountList | null> {
    return this.gqlQuery(
      graphId,
      ListLedgerBankAccountsDocument,
      { entityId: options?.entityId ?? null },
      'List bank accounts',
      (data) => data.bankAccounts
    )
  }

  /**
   * Point a bank feed's account at a chart account. `element_id` links an
   * existing account (its chart's entity takes the feed); `entity_id` alone
   * creates one in that entity's chart. This is how a feed account is bound
   * to a subsidiary: lines still in the inbox move with it, posted entries
   * stay where they were posted. An account another connection already
   * feeds is refused.
   */
  async linkBankAccount(
    graphId: string,
    body: LinkBankAccountRequest
  ): Promise<LinkBankAccountResponse> {
    const envelope = await this.callOperation('Link bank account', (o) =>
      linkBankAccount({ ...o, path: { graph_id: graphId }, body })
    )
    return this.requireResult('Link bank account', envelope.result)
  }

  // ── Transactions ────────────────────────────────────────────────────

  /** List transactions with optional type + date filters and pagination. */
  async listTransactions(
    graphId: string,
    options?: {
      type?: string
      startDate?: string
      endDate?: string
      limit?: number
      offset?: number
      entityId?: string | null
    }
  ): Promise<LedgerTransactionList | null> {
    return this.gqlQuery(
      graphId,
      ListLedgerTransactionsDocument,
      {
        type: options?.type ?? null,
        startDate: options?.startDate ?? null,
        endDate: options?.endDate ?? null,
        limit: options?.limit ?? 100,
        offset: options?.offset ?? 0,
        entityId: options?.entityId ?? null,
      },
      'List transactions',
      (data) => data.transactions
    )
  }

  // ── Journal entries ─────────────────────────────────────────────────

  /**
   * List journal entries with their line items, newest first.
   *
   * The entry-centric read. `listTransactions` walks transactions and hangs
   * entries off them, so an entry with no parent transaction appears in
   * nothing it returns — and the schedule engine and event handlers create
   * exactly those, which is why everything a period close posts is absent
   * from that surface. Here `transactionId` is null for a standalone entry
   * rather than absent data.
   *
   * Filter by `provenance` (`schedule_derived` for what a close posted),
   * `type` (`adjusting` / `closing`), `status`, or a parent `transactionId`.
   */
  async listJournalEntries(
    graphId: string,
    options?: {
      startDate?: string
      endDate?: string
      status?: string
      type?: string
      provenance?: string
      transactionId?: string
      limit?: number
      offset?: number
      entityId?: string | null
    }
  ): Promise<LedgerJournalEntryList | null> {
    return this.gqlQuery(
      graphId,
      ListLedgerJournalEntriesDocument,
      {
        startDate: options?.startDate ?? null,
        endDate: options?.endDate ?? null,
        status: options?.status ?? null,
        type: options?.type ?? null,
        provenance: options?.provenance ?? null,
        transactionId: options?.transactionId ?? null,
        limit: options?.limit ?? 100,
        offset: options?.offset ?? 0,
        entityId: options?.entityId ?? null,
      },
      'List journal entries',
      (data) => data.journalEntries
    )
  }

  /** Get transaction detail with entries + line items. */
  async getTransaction(graphId: string, transactionId: string): Promise<LedgerTransaction | null> {
    return this.gqlQuery(
      graphId,
      GetLedgerTransactionDocument,
      { transactionId },
      'Get transaction',
      (data) => data.transaction
    )
  }

  // ── Event Blocks (Inbox) ────────────────────────────────────────────

  /**
   * List captured event blocks for the inbox surface.
   *
   * Pass `status: 'captured'` for the default un-reviewed view. Use
   * `eventType` filters like `'invoice_issued'` / `'bill_received'` to
   * narrow by source class. Approve/reject via `updateEventBlock`.
   */
  async listEventBlocks(
    graphId: string,
    options?: {
      eventType?: string
      eventCategory?: string
      status?: string
      agentId?: string
      source?: string
      /**
       * The id a source sent the event under. With `source` it names at
       * most one event.
       */
      externalId?: string
      /** Only posted events whose source payload changed afterwards. */
      isReconcilingItem?: boolean
      limit?: number
      offset?: number
      entityId?: string | null
    }
  ): Promise<LedgerEventBlock[]> {
    return this.gqlQuery(
      graphId,
      ListLedgerEventBlocksDocument,
      {
        eventType: options?.eventType ?? null,
        eventCategory: options?.eventCategory ?? null,
        status: options?.status ?? null,
        agentId: options?.agentId ?? null,
        source: options?.source ?? null,
        externalId: options?.externalId ?? null,
        isReconcilingItem: options?.isReconcilingItem ?? null,
        limit: options?.limit ?? 50,
        offset: options?.offset ?? 0,
        entityId: options?.entityId ?? null,
      },
      'List event blocks',
      (data) => data.eventBlocks
    )
  }

  /** Get event block detail (carries the metadata blob with nested entries). */
  async getEventBlock(graphId: string, eventId: string): Promise<LedgerEventBlockDetail | null> {
    return this.gqlQuery(
      graphId,
      GetLedgerEventBlockDocument,
      { id: eventId },
      'Get event block',
      (data) => data.eventBlock
    )
  }

  // ── Agents (REA counterparties) ─────────────────────────────────────

  /**
   * List agents — REA-aligned counterparties (customers, vendors,
   * employees). Defaults to active agents only; pass `isActive: null`
   * to include deactivated ones.
   */
  async listAgents(
    graphId: string,
    options?: {
      agentType?: string
      source?: string
      isActive?: boolean | null
      limit?: number
      offset?: number
    }
  ): Promise<LedgerAgent[]> {
    return this.gqlQuery(
      graphId,
      ListLedgerAgentsDocument,
      {
        agentType: options?.agentType ?? null,
        source: options?.source ?? null,
        isActive: options?.isActive === undefined ? true : options.isActive,
        limit: options?.limit ?? 50,
        offset: options?.offset ?? 0,
      },
      'List agents',
      (data) => data.agents
    )
  }

  /** Get agent detail by id. */
  async getAgent(graphId: string, agentId: string): Promise<LedgerAgentDetail | null> {
    return this.gqlQuery(
      graphId,
      GetLedgerAgentDocument,
      { id: agentId },
      'Get agent',
      (data) => data.agent
    )
  }

  // ── Receivables and payables ────────────────────────────────────────

  /**
   * Receivables or payables aged at a date (`options.asOf`, `YYYY-MM-DD`,
   * default today on the server): totals by days past due, a row per
   * counterparty, and each entity's open items tied out to its receivables
   * or payables account (`differenceCents`, never plugged: open items less
   * the control balance less `pendingCloseCents`, what the next close will
   * post from documents the aging already counts). `options.scope`
   * is `entity` (one entity's books, `options.entityId` default the group
   * parent) or `group` (the parent and its members consolidated in full,
   * with what they owe each other in `intercompany` and `pairs`). An item
   * with no due date of its own is due on receipt and counted in
   * `defaultedDueDateCount`.
   */
  async getAgedBalances(
    graphId: string,
    kind: LedgerOpenItemKind,
    options?: {
      asOf?: string | null
      entityId?: string | null
      scope?: 'entity' | 'group'
    }
  ): Promise<LedgerAgedBalances> {
    const variables = {
      asOf: options?.asOf ?? null,
      entityId: options?.entityId ?? null,
      scope: options?.scope ?? 'entity',
    }
    if (kind === 'receivables') {
      return this.gqlQuery(
        graphId,
        AgedReceivablesDocument,
        variables,
        'Aged receivables',
        (data) => data.agedReceivables
      )
    }
    return this.gqlQuery(
      graphId,
      AgedPayablesDocument,
      variables,
      'Aged payables',
      (data) => data.agedPayables
    )
  }

  /**
   * One counterparty's open invoices (`receivables`) or bills (`payables`)
   * at a date, oldest first, each with its due date, days past due and
   * bucket — the drill from an aged row into its documents.
   */
  async getOpenItemsForAgent(
    graphId: string,
    agentId: string,
    kind: LedgerOpenItemKind,
    options?: { asOf?: string | null; entityId?: string | null }
  ): Promise<LedgerOpenItem[]> {
    return this.gqlQuery(
      graphId,
      OpenItemsForAgentDocument,
      {
        agentId,
        kind,
        asOf: options?.asOf ?? null,
        entityId: options?.entityId ?? null,
      },
      'Open items for agent',
      (data) => data.openItemsForAgent
    )
  }

  /**
   * The open invoices or bills a payment or bank line may settle: its own
   * entity's and counterparty's, open at its date, an exact amount match
   * first, then the oldest due date. `classifiedToControl` says the line
   * went to a receivables or payables account — when the inbox offers the
   * pick. Record the choice with `discharge_allocations` on
   * `updateEventBlock`; nothing settles without one. Null when there is no
   * such event.
   */
  async getDischargeCandidates(
    graphId: string,
    eventId: string
  ): Promise<LedgerDischargeCandidates | null> {
    return this.gqlQuery(
      graphId,
      DischargeCandidatesDocument,
      { eventId },
      'Discharge candidates',
      (data) => data.dischargeCandidates
    )
  }

  // ── Management dimensions ─────────────────────────────────────────

  /**
   * The graph's management dimension members — departments, classes,
   * locations, projects — by axis then name, each with how many lines carry
   * it. `types` lists the axes the graph has members on. Retired members
   * are left out unless `options.includeInactive`.
   */
  async getDimensions(
    graphId: string,
    options?: { dimensionType?: string | null; includeInactive?: boolean }
  ): Promise<LedgerDimensionList | null> {
    return this.gqlQuery(
      graphId,
      ListLedgerDimensionsDocument,
      {
        dimensionType: options?.dimensionType ?? null,
        includeInactive: options?.includeInactive ?? false,
      },
      'List dimensions',
      (data) => data.dimensions
    )
  }

  /**
   * Add a member to a management dimension (`dimension_type`: department,
   * class, location, project, or an axis of your own). `value`, the
   * member's key within its axis, defaults to a slug of the name; a
   * duplicate key is refused (409).
   */
  async createDimension(
    graphId: string,
    body: CreateDimensionRequest,
    idempotencyKey?: string
  ): Promise<DimensionResponse> {
    const envelope = await this.callOperation('Create dimension', (o) =>
      createDimension({
        ...withIdempotencyKey(o, idempotencyKey),
        path: { graph_id: graphId },
        body,
      })
    )
    return this.requireResult('Create dimension', envelope.result)
  }

  /**
   * Rename a member, or retire it with `is_active: false`: it stays on the
   * lines that carry it and goes on no new ones. A member synced from
   * QuickBooks keeps QuickBooks's name.
   */
  async updateDimension(graphId: string, body: UpdateDimensionRequest): Promise<DimensionResponse> {
    const envelope = await this.callOperation('Update dimension', (o) =>
      updateDimension({ ...o, path: { graph_id: graphId }, body })
    )
    return this.requireResult('Update dimension', envelope.result)
  }

  // ── Trial Balance ──────────────────────────────────────────────────

  /**
   * Trial balance by raw CoA account. `options.dimension` sums one
   * management dimension member's lines (`memberId: 'unallocated'` for the
   * lines no member of the axis tags); such a balance need not foot, and
   * says so in `sliced`.
   */
  async getTrialBalance(
    graphId: string,
    options?: {
      startDate?: string
      endDate?: string
      entityId?: string | null
      dimension?: { type: string; memberId: string } | null
    }
  ): Promise<LedgerTrialBalance | null> {
    return this.gqlQuery(
      graphId,
      GetLedgerTrialBalanceDocument,
      {
        startDate: options?.startDate ?? null,
        endDate: options?.endDate ?? null,
        entityId: options?.entityId ?? null,
        dimensionType: options?.dimension?.type ?? null,
        dimensionMemberId: options?.dimension?.memberId ?? null,
      },
      'Get trial balance',
      (data) => data.trialBalance
    )
  }

  /**
   * One entity's posted lines on one account, oldest first, each with the
   * balance it leaves, between an opening and a closing balance that agree
   * with the trial balance. An income or expense account opens at the fiscal
   * year's start. `options.after` takes the last page's `nextCursor`;
   * `options.dimension` or `options.flowElementId` reads one slice.
   */
  async getAccountRegister(
    graphId: string,
    accountId: string,
    options?: {
      startDate?: string
      endDate?: string
      entityId?: string | null
      dimension?: { type: string; memberId: string } | null
      flowElementId?: string | null
      includeDrafts?: boolean
      after?: string | null
      limit?: number | null
    }
  ): Promise<LedgerAccountRegister | null> {
    return this.gqlQuery(
      graphId,
      GetLedgerAccountRegisterDocument,
      {
        accountId,
        startDate: options?.startDate ?? null,
        endDate: options?.endDate ?? null,
        entityId: options?.entityId ?? null,
        dimensionType: options?.dimension?.type ?? null,
        dimensionMemberId: options?.dimension?.memberId ?? null,
        flowElementId: options?.flowElementId ?? null,
        includeDrafts: options?.includeDrafts ?? false,
        after: options?.after ?? null,
        limit: options?.limit ?? null,
      },
      'Get account register',
      (data) => data.accountRegister
    )
  }

  /** Trial balance rolled up to GAAP reporting concepts via a mapping. */
  async getMappedTrialBalance(
    graphId: string,
    mappingId: string,
    options?: { startDate?: string; endDate?: string }
  ): Promise<LedgerMappedTrialBalance | null> {
    return this.gqlQuery(
      graphId,
      GetLedgerMappedTrialBalanceDocument,
      {
        mappingId,
        startDate: options?.startDate ?? null,
        endDate: options?.endDate ?? null,
      },
      'Get mapped trial balance',
      (data) => data.mappedTrialBalance
    )
  }

  // ── Taxonomy ────────────────────────────────────────────────────────

  /** Get the locked US GAAP reporting taxonomy for this graph. */
  async getReportingTaxonomy(graphId: string): Promise<LedgerReportingTaxonomy | null> {
    return this.gqlQuery(
      graphId,
      GetLedgerReportingTaxonomyDocument,
      undefined,
      'Get reporting taxonomy',
      (data) => data.reportingTaxonomy
    )
  }

  /** List active taxonomies with optional type filter. */
  async listTaxonomies(
    graphId: string,
    options?: { taxonomyType?: string }
  ): Promise<LedgerTaxonomy[]> {
    const list = await this.gqlQuery(
      graphId,
      ListLedgerTaxonomiesDocument,
      { taxonomyType: options?.taxonomyType ?? null },
      'List taxonomies',
      (data) => data.taxonomies
    )
    return list?.taxonomies ?? []
  }

  /**
   * Link the graph's entity to a taxonomy (ENTITY_HAS_TAXONOMY edge).
   * Idempotent — returns existing linkage if already present.
   */
  async linkEntityTaxonomy(
    graphId: string,
    body: LinkEntityTaxonomyRequest
  ): Promise<EntityTaxonomyResponse> {
    const envelope = await this.callOperation('Link entity taxonomy', (o) =>
      linkEntityTaxonomy({ ...o, path: { graph_id: graphId }, body })
    )
    return this.requireResult('Link entity taxonomy', envelope.result)
  }

  /**
   * Create a taxonomy block atomically (taxonomy + structures + elements +
   * associations + rules in one envelope).
   */
  async createTaxonomyBlock(
    graphId: string,
    body: CreateTaxonomyBlockRequest,
    idempotencyKey?: string
  ): Promise<TaxonomyBlockEnvelope> {
    const envelope = await this.callOperation('Create taxonomy block', (o) =>
      createTaxonomyBlock({
        ...withIdempotencyKey(o, idempotencyKey),
        path: { graph_id: graphId },
        body,
      })
    )
    return this.requireResult('Create taxonomy block', envelope.result)
  }

  /** Update a taxonomy block — add/update/remove elements, structures, associations, or rules. */
  async updateTaxonomyBlock(
    graphId: string,
    body: UpdateTaxonomyBlockRequest
  ): Promise<TaxonomyBlockEnvelope> {
    const envelope = await this.callOperation('Update taxonomy block', (o) =>
      updateTaxonomyBlock({ ...o, path: { graph_id: graphId }, body })
    )
    return this.requireResult('Update taxonomy block', envelope.result)
  }

  /** Delete a taxonomy block. Cascades through elements, structures, and associations. */
  async deleteTaxonomyBlock(
    graphId: string,
    body: DeleteTaxonomyBlockRequest
  ): Promise<DeleteTaxonomyBlockResponse> {
    const envelope = await this.callOperation('Delete taxonomy block', (o) =>
      deleteTaxonomyBlock({ ...o, path: { graph_id: graphId }, body })
    )
    return (envelope.result ?? { deleted: true }) as DeleteTaxonomyBlockResponse
  }

  /**
   * Bind a platform Document (or one section) to a disclosure element as a
   * Nonnumeric text-block fact in a standing 'disclosure' FactSet.
   * Re-binding the same element and period replaces the fact
   * (`replaced: true` in the response).
   */
  async bindTextBlock(
    graphId: string,
    body: BindTextBlockRequest,
    idempotencyKey?: string
  ): Promise<BindTextBlockResponse> {
    const envelope = await this.callOperation('Bind text block', (o) =>
      bindTextBlock({ ...withIdempotencyKey(o, idempotencyKey), path: { graph_id: graphId }, body })
    )
    return this.requireResult('Bind text block', envelope.result)
  }

  /** List elements (CoA accounts, GAAP concepts, etc.) with filters. */
  async listElements(
    graphId: string,
    options?: {
      taxonomyId?: string
      source?: string
      classification?: string
      isAbstract?: boolean
      /** Include retired accounts (`isActive: false`), to reactivate one. */
      includeInactive?: boolean
      limit?: number
      offset?: number
    }
  ): Promise<LedgerElementList | null> {
    return this.gqlQuery(
      graphId,
      ListLedgerElementsDocument,
      {
        taxonomyId: options?.taxonomyId ?? null,
        source: options?.source ?? null,
        classification: options?.classification ?? null,
        isAbstract: options?.isAbstract ?? null,
        includeInactive: options?.includeInactive ?? false,
        limit: options?.limit ?? 100,
        offset: options?.offset ?? 0,
      },
      'List elements',
      (data) => data.elements
    )
  }

  /**
   * rs-gaap concepts a CoA element of the given EFS `classification`
   * (asset / liability / equity / revenue / expense) may map to — limited
   * to concepts that render under the Reporting Style of the entity whose
   * chart is being mapped (`options.entityId`, default the group parent),
   * with statement-level subtotals excluded. Use this to populate the
   * mapping picker so it never offers an unreachable target.
   */
  async getMappingCandidates(
    graphId: string,
    classification: string,
    options?: { entityId?: string | null }
  ): Promise<LedgerMappingCandidate[]> {
    return this.gqlQuery(
      graphId,
      MappingCandidatesDocument,
      { classification, entityId: options?.entityId ?? null },
      'Mapping candidates',
      (data) => data.mappingCandidates
    )
  }

  /**
   * The cash flow rows a line may be tagged with: the leaf investing and
   * financing rows of the entity's cash flow statement under its Reporting
   * Style (`options.entityId`, default the group parent), in statement
   * order. A flow is a second classification beside the account — it
   * overrides the account's default flow on the cash flow and equity
   * statements — and this is the set the write path accepts, so a picker
   * built from it never offers a row the statement cannot present. The
   * `qname` is what a bank line's `classified_flow_qname` takes.
   */
  async getFlowCandidates(
    graphId: string,
    options?: { entityId?: string | null }
  ): Promise<LedgerFlowCandidate[]> {
    return this.gqlQuery(
      graphId,
      FlowCandidatesDocument,
      { entityId: options?.entityId ?? null },
      'Flow candidates',
      (data) => data.flowCandidates
    )
  }

  /** CoA elements not yet mapped to a reporting concept. */
  async listUnmappedElements(
    graphId: string,
    options?: { mappingId?: string }
  ): Promise<LedgerUnmappedElement[]> {
    return this.gqlQuery(
      graphId,
      ListLedgerUnmappedElementsDocument,
      { mappingId: options?.mappingId ?? null },
      'List unmapped elements',
      (data) => data.unmappedElements
    )
  }

  // ── Structures ──────────────────────────────────────────────────────

  /** List reporting structures (IS, BS, CF, schedules) with optional filters. */
  async listStructures(
    graphId: string,
    options?: { taxonomyId?: string; blockType?: string }
  ): Promise<LedgerStructure[]> {
    const list = await this.gqlQuery(
      graphId,
      ListLedgerStructuresDocument,
      {
        taxonomyId: options?.taxonomyId ?? null,
        blockType: options?.blockType ?? null,
      },
      'List structures',
      (data) => data.structures
    )
    return list?.structures ?? []
  }

  // ── Mappings ────────────────────────────────────────────────────────

  /**
   * List active CoA→reporting mapping structures, the book mapping first.
   * Each carries `framework`: the reporting framework it maps the chart into,
   * and `entityId`: the entity whose chart it maps from, so whose reports it
   * can produce. `options.entityId` keeps that entity's mappings only.
   */
  async listMappings(
    graphId: string,
    options?: { entityId?: string | null }
  ): Promise<LedgerMappingInfo[]> {
    const list = await this.gqlQuery(
      graphId,
      ListLedgerMappingsDocument,
      { entityId: options?.entityId ?? null },
      'List mappings',
      (data) => data.mappings
    )
    return list?.structures ?? []
  }

  /** Get a mapping structure with all its associations. */
  async getMapping(graphId: string, mappingId: string): Promise<LedgerMapping | null> {
    return this.gqlQuery(
      graphId,
      GetLedgerMappingDocument,
      { mappingId },
      'Get mapping',
      (data) => data.mapping
    )
  }

  /** Mapping coverage stats — how many CoA elements are mapped. */
  async getMappingCoverage(
    graphId: string,
    mappingId: string
  ): Promise<LedgerMappingCoverage | null> {
    return this.gqlQuery(
      graphId,
      GetLedgerMappingCoverageDocument,
      { mappingId },
      'Get mapping coverage',
      (data) => data.mappingCoverage
    )
  }

  /** Create a manual mapping association between two elements. */
  async createMappingAssociation(
    graphId: string,
    body: CreateMappingAssociationOperation
  ): Promise<AssociationResponse> {
    const envelope = await this.callOperation('Create mapping association', (o) =>
      createMappingAssociation({ ...o, path: { graph_id: graphId }, body })
    )
    return this.requireResult('Create mapping association', envelope.result)
  }

  /**
   * Confirm a mapping association: a person has reviewed it and it is right.
   * Stamps `approved_by` on the association and returns it, so it no longer
   * reads as awaiting review. Not available over MCP.
   */
  async confirmMappingAssociation(
    graphId: string,
    body: ConfirmMappingAssociationOperation
  ): Promise<AssociationResponse> {
    const envelope = await this.callOperation('Confirm mapping association', (o) =>
      confirmMappingAssociation({ ...o, path: { graph_id: graphId }, body })
    )
    return this.requireResult('Confirm mapping association', envelope.result)
  }

  /** Delete a mapping association. */
  async deleteMappingAssociation(
    graphId: string,
    body: DeleteMappingAssociationOperation
  ): Promise<DeleteResult> {
    const envelope = await this.callOperation('Delete mapping association', (o) =>
      deleteMappingAssociation({ ...o, path: { graph_id: graphId }, body })
    )
    return (envelope.result ?? { deleted: true }) as DeleteResult
  }

  /**
   * Trigger the AI mapping operator. Returns the operation id — async; the
   * operator runs in the background. Consumers can subscribe to progress
   * via `/v1/operations/{operationId}/stream`.
   */
  async autoMapElements(
    graphId: string,
    body: AutoMapElementsOperation
  ): Promise<{ operationId: string; status: OperationEnvelope['status'] }> {
    const envelope = await this.callOperation('Auto-map elements', (o) =>
      autoMapElements({ ...o, path: { graph_id: graphId }, body })
    )
    return { operationId: envelope.operationId, status: envelope.status }
  }

  // ── Information Blocks ─────────────────────────────────────────────

  /**
   * Fetch an Information Block envelope by id — the generic
   * cross-block-type read. Returns `null` when the block doesn't exist
   * (or its type isn't registered).
   *
   * `options.scenarioId` selects the FactSet slice: omitted = actuals;
   * a forecast block's structure id = that scenario's parallel universe
   * (statement envelopes bind its latest computed month, metric
   * envelopes extend the series with "(forecast)"-labeled columns).
   *
   * `options.series` renders a statement block as its whole report-set
   * time series — one column per period; combined with `scenarioId` the
   * columns cross the actuals/forecast seam and forecast columns carry
   * `periods[].forecast === true`. Non-statement block types ignore it
   * (metric envelopes are always the full series).
   *
   * `options.seriesHistory` / `options.seriesForecast` window the series
   * to its seam-adjacent columns — the last N actual columns and the
   * first N forecast columns; omitted = unbounded. Passing either sends
   * the windowed query document, which requires a backend that knows the
   * window arguments — a pre-window server rejects it. Callers that
   * never pass a window keep the un-windowed document and stay
   * compatible with older backends.
   *
   * `options.entityId` picks whose books a block shared by the group
   * reads (statements, metrics, disclosures); omitted, the scenario's
   * entity, else the group parent. A schedule, reconciliation or forecast
   * always reads its own entity's. The envelope's `entityId` names the
   * entity it read.
   */
  async getInformationBlock(
    graphId: string,
    id: string,
    options?: {
      scenarioId?: string
      series?: boolean
      seriesHistory?: number
      seriesForecast?: number
      entityId?: string | null
    }
  ): Promise<InformationBlock | null> {
    const windowed = options?.seriesHistory !== undefined || options?.seriesForecast !== undefined
    const block = windowed
      ? await this.gqlQuery(
          graphId,
          GetInformationBlockWindowedDocument,
          {
            id,
            scenarioId: options?.scenarioId ?? null,
            series: options?.series ?? false,
            seriesHistory: options?.seriesHistory ?? null,
            seriesForecast: options?.seriesForecast ?? null,
            entityId: options?.entityId ?? null,
          },
          'Get information block',
          (data) => data.informationBlock ?? null
        )
      : await this.gqlQuery(
          graphId,
          GetInformationBlockDocument,
          {
            id,
            scenarioId: options?.scenarioId ?? null,
            series: options?.series ?? false,
            entityId: options?.entityId ?? null,
          },
          'Get information block',
          (data) => data.informationBlock ?? null
        )
    return block ?? null
  }

  /**
   * List Information Block envelopes with optional block_type + category
   * filters. Replaces the old `listSchedules` method — callers use
   * `{blockType: 'schedule'}` to get the same set of blocks.
   * `options.scenarioId` threads into each envelope's FactSet binding
   * (the block list itself is scenario-independent).
   *
   * `options.entityId` (omitted: the scenario's entity, else the group
   * parent) lists the blocks shared by the group plus that entity's own
   * schedules, reconciliations and forecasts, never another entity's;
   * shared blocks read its books.
   */
  async listInformationBlocks(
    graphId: string,
    options?: {
      blockType?: string
      category?: string
      limit?: number
      offset?: number
      scenarioId?: string
      entityId?: string | null
    }
  ): Promise<InformationBlockList> {
    const blocks = await this.gqlQuery(
      graphId,
      ListInformationBlocksDocument,
      {
        blockType: options?.blockType ?? null,
        category: options?.category ?? null,
        limit: options?.limit ?? null,
        offset: options?.offset ?? null,
        scenarioId: options?.scenarioId ?? null,
        entityId: options?.entityId ?? null,
      },
      'List information blocks',
      (data) => data.informationBlocks
    )
    return blocks ?? []
  }

  /**
   * List Information Blocks as identities and counts, one row per block —
   * the rows, filters, order and page of `listInformationBlocks`, read in
   * one query instead of an envelope build per block. The call that fills
   * a picker: `factCount > 0` marks a block whose envelope carries facts
   * (a library-seeded structure variant carries none); a block's atoms
   * come from `getInformationBlock`.
   */
  async listInformationBlockSummaries(
    graphId: string,
    options?: {
      blockType?: string
      category?: string
      limit?: number
      offset?: number
      scenarioId?: string
      entityId?: string | null
    }
  ): Promise<InformationBlockSummaryList> {
    const rows = await this.gqlQuery(
      graphId,
      ListInformationBlockSummariesDocument,
      {
        blockType: options?.blockType ?? null,
        category: options?.category ?? null,
        limit: options?.limit ?? null,
        offset: options?.offset ?? null,
        scenarioId: options?.scenarioId ?? null,
        entityId: options?.entityId ?? null,
      },
      'List information block summaries',
      (data) => data.informationBlockSummaries
    )
    return rows ?? []
  }

  // ── Schedules ──────────────────────────────────────────────────────

  /**
   * Create an Information Block of any registered block_type.
   *
   * Generic wrapper over `create-information-block`. Pass a typed
   * `CreateInformationBlockRequest` body — the discriminator routes
   * server-side to the correct dispatch handler. It creates `schedule`
   * blocks (also `createSchedule`) and `forecast` blocks; every other
   * block type is built by its own operation (statements by
   * `createReport`, reconciliations by `refreshReconciliations`), and
   * naming one here returns 501 with a hint naming that operation.
   */
  async createInformationBlock(
    graphId: string,
    body: CreateInformationBlockRequest,
    options?: { idempotencyKey?: string }
  ): Promise<InformationBlockEnvelope> {
    const envelope = await this.callOperation('Create information block', (o) =>
      createInformationBlock({
        ...withIdempotencyKey(o, options?.idempotencyKey),
        path: { graph_id: graphId },
        body,
      })
    )
    return this.requireResult('Create information block', envelope.result)
  }

  /**
   * Update an Information Block in place. Generic wrapper over
   * `update-information-block`.
   */
  async updateInformationBlock(
    graphId: string,
    body: UpdateInformationBlockRequest
  ): Promise<InformationBlockEnvelope> {
    const envelope = await this.callOperation('Update information block', (o) =>
      updateInformationBlock({ ...o, path: { graph_id: graphId }, body })
    )
    return this.requireResult('Update information block', envelope.result)
  }

  /**
   * Delete an Information Block. Generic wrapper over
   * `delete-information-block`. Cascades through any facts /
   * associations tied to the block.
   */
  async deleteInformationBlock(
    graphId: string,
    body: DeleteInformationBlockRequest
  ): Promise<DeleteInformationBlockResponse> {
    const envelope = await this.callOperation('Delete information block', (o) =>
      deleteInformationBlock({ ...o, path: { graph_id: graphId }, body })
    )
    return (envelope.result ?? { deleted: true }) as DeleteInformationBlockResponse
  }

  /** Create a new schedule with pre-generated monthly facts. */
  async createSchedule(
    graphId: string,
    options: CreateScheduleOptions
  ): Promise<ScheduleBlockCreated> {
    const body: CreateInformationBlockRequest = {
      block_type: 'schedule',
      payload: toScheduleDefinition(options),
    }
    const envelope = await this.callOperation('Create schedule', (o) =>
      createInformationBlock({ ...o, path: { graph_id: graphId }, body })
    )
    // `create-information-block` returns an InformationBlockEnvelope, not the
    // ScheduleCreatedResponse shape this used to decode — there is no
    // `structure_id` / `total_periods` / `total_facts` / `rule_summary` on the
    // wire, so all four read `undefined` and callers got
    // `structureId: undefined`. The block's own `id` is the structure id.
    // `rebuildSchedule` below is unaffected: that route does return
    // ScheduleCreatedResponse.
    const block = this.requireResult('Create schedule', envelope.result)
    return {
      structureId: block.id,
      name: block.name,
      taxonomyId: block.taxonomy_id ?? null,
      totalFacts: block.facts?.length ?? null,
    }
  }

  /**
   * Generate a schedule from a definition without keeping it: the same
   * generator and guards as `createSchedule`, run and rolled back. Returns
   * the envelope create would leave (its ids provisional), the roll-forward
   * (the balance the schedule carries period by period; a loan's note, with
   * its interest, payment, principal and current portion), and warnings
   * naming any active schedule already posting the same accounts in the
   * same months. A definition create would refuse (a roll-forward that
   * climbs where it should fall, legs that do not balance) is refused here
   * with the period that breaks. With `replacesStructureId`, `replaces`
   * says what the schedule being edited or recreated has posted, by month,
   * and the path the change takes: `rebuild` (save through
   * `rebuildSchedule`) while nothing has posted, `terminate_and_succeed`
   * after.
   */
  async previewSchedule(
    graphId: string,
    options: PreviewScheduleOptions
  ): Promise<SchedulePreview> {
    const body: PreviewScheduleRequest = {
      ...toScheduleDefinition(options),
      replaces_structure_id: options.replacesStructureId ?? undefined,
    }
    const envelope = await this.callOperation('Preview schedule', (o) =>
      previewSchedule({ ...o, path: { graph_id: graphId }, body })
    )
    const raw = this.requireResult('Preview schedule', envelope.result)
    return {
      envelope: raw.envelope,
      rollForward: (raw.roll_forward ?? []).map((row) => ({
        periodStart: row.period_start,
        periodEnd: row.period_end,
        opening: row.opening,
        amount: row.amount,
        closing: row.closing,
        scope: row.scope,
        interest: row.interest ?? null,
        payment: row.payment ?? null,
        principal: row.principal ?? null,
        currentPortion: row.current_portion ?? null,
      })),
      warnings: raw.warnings ?? [],
      replaces: raw.replaces
        ? {
            structureId: raw.replaces.structure_id,
            name: raw.replaces.name,
            postedEntryCount: raw.replaces.posted_entry_count,
            postedPeriods: raw.replaces.posted_periods ?? [],
            draftEntryCount: raw.replaces.draft_entry_count ?? 0,
            path: raw.replaces.path,
          }
        : null,
    }
  }

  /**
   * Rename a schedule. For other block fields use `updateInformationBlock`
   * with a `schedule` payload.
   */
  async updateSchedule(
    graphId: string,
    structureId: string,
    options: { name?: string }
  ): Promise<InformationBlockEnvelope> {
    const body: UpdateInformationBlockRequest = {
      block_type: 'schedule',
      payload: { structure_id: structureId, ...options },
    }
    const envelope = await this.callOperation('Update schedule', (o) =>
      updateInformationBlock({ ...o, path: { graph_id: graphId }, body })
    )
    return this.requireResult('Update schedule', envelope.result)
  }

  /** Permanently delete a schedule (cascades through facts + associations). */
  async deleteSchedule(
    graphId: string,
    structureId: string
  ): Promise<DeleteInformationBlockResponse> {
    const body: DeleteInformationBlockRequest = {
      block_type: 'schedule',
      payload: { structure_id: structureId },
    }
    const envelope = await this.callOperation('Delete schedule', (o) =>
      deleteInformationBlock({ ...o, path: { graph_id: graphId }, body })
    )
    return (envelope.result ?? { deleted: true }) as DeleteInformationBlockResponse
  }

  /**
   * Rebuild a schedule in place — atomic alternative to
   * delete-then-recreate (which orphans pending obligations). Preserves
   * the structure id, element associations, and taxonomy; voids the old
   * pending obligation chain; deletes the old facts + SumEquals rules;
   * and regenerates fresh forward facts + a fresh obligation chain from
   * the schedule's stored definition. The historical-vs-in-scope split
   * is re-derived from the CURRENT fiscal calendar `closed_through`, so
   * a rebuild re-scopes the schedule to today's close state. Use this to
   * pick up a fixed generator without orphaning obligations.
   *
   * It is also how an edit is saved while nothing has posted: the
   * definition fields on `options` (`periodStart`, `periodEnd`,
   * `monthlyAmount`, `entryTemplate` replacing the stored one whole,
   * `scheduleMetadata` for only the fields named) replace the stored
   * definition before it regenerates, as the schedule's envelope reads them
   * back (`artifact.mechanics`). Omitted fields keep their stored values.
   * Refused once an entry has posted; `previewSchedule` with
   * `replacesStructureId` says which path an edit takes.
   *
   * Returns the {@link ScheduleCreated} rebuild summary (periods, facts,
   * rule results) — richer than `createSchedule`'s {@link ScheduleBlockCreated}.
   */
  async rebuildSchedule(
    graphId: string,
    structureId: string,
    options?: RebuildScheduleOptions
  ): Promise<ScheduleCreated> {
    const body: RebuildScheduleRequest = {
      structure_id: structureId,
      period_start: options?.periodStart,
      period_end: options?.periodEnd,
      monthly_amount: options?.monthlyAmount,
      entry_template: options?.entryTemplate ? toEntryTemplate(options.entryTemplate) : undefined,
      schedule_metadata: options?.scheduleMetadata
        ? toScheduleMetadata(options.scheduleMetadata)
        : undefined,
    }
    const envelope = await this.callOperation('Rebuild schedule', (o) =>
      rebuildSchedule({
        ...withIdempotencyKey(o, options?.idempotencyKey),
        path: { graph_id: graphId },
        body,
      })
    )
    const raw = envelope.result as unknown as RawScheduleCreatedResult
    return {
      structureId: raw.structure_id,
      name: raw.name,
      taxonomyId: raw.taxonomy_id,
      totalPeriods: raw.total_periods,
      totalFacts: raw.total_facts,
      ruleSummary: raw.rule_summary ?? null,
      scheduleCreatedEventId: raw.schedule_created_event_id ?? null,
      pendingEventCount: raw.pending_event_count ?? 0,
      warnings: raw.warnings ?? [],
    }
  }

  /**
   * Dispose of a schedule asset — atomically truncates forward facts,
   * deletes the SumEquals rule, and posts a balanced disposal entry.
   *
   * Routes through `create-event-block` with `event_type='asset_disposed'`.
   * `occurred_at` is required and represents the disposal date.
   * `source` defaults to `'manual'` (user-initiated disposal); sync
   * adapters override.
   */
  async disposeSchedule(
    graphId: string,
    options: {
      scheduleId: string
      occurredAt: string
      proceeds?: number
      proceedsElementId?: string | null
      gainLossElementId?: string | null
      memo?: string | null
      reason?: string
      source?: string
    }
  ): Promise<EventBlockEnvelope> {
    const body: CreateEventBlockRequest = {
      event_type: 'asset_disposed',
      event_category: 'adjustment',
      source: options.source ?? 'manual',
      occurred_at: options.occurredAt,
      apply_handlers: true,
      metadata: {
        schedule_id: options.scheduleId,
        proceeds: options.proceeds ?? 0,
        proceeds_element_id: options.proceedsElementId ?? null,
        gain_loss_element_id: options.gainLossElementId ?? null,
        memo: options.memo ?? null,
        reason: options.reason ?? 'asset_disposed_event',
      },
    }
    const envelope = await this.callOperation('Dispose schedule', (o) =>
      createEventBlock({ ...o, path: { graph_id: graphId }, body })
    )
    return this.requireResult('Dispose schedule', envelope.result)
  }

  /** Evaluate taxonomy rules against facts in a structure. */
  async evaluateRules(graphId: string, body: EvaluateRulesRequest): Promise<EvaluateRulesResponse> {
    const envelope = await this.callOperation('Evaluate rules', (o) =>
      evaluateRules({ ...o, path: { graph_id: graphId }, body })
    )
    return this.requireResult('Evaluate rules', envelope.result)
  }

  /**
   * Compute a metric block's `Derive` rules for a period, upserting the
   * standing `factset_type='metric'` FactSet (one per structure +
   * entity + period_end; re-running a period replaces its facts).
   * Operands bind to the entity's most recent persisted report facts at
   * `period_end`. Unresolvable metrics come back in `skipped` with a
   * reason rather than failing the run.
   */
  async computeMetrics(
    graphId: string,
    body: ComputeMetricsRequest,
    options?: { idempotencyKey?: string }
  ): Promise<ComputeMetricsResponse> {
    const envelope = await this.callOperation('Compute metrics', (o) =>
      computeMetrics({
        ...withIdempotencyKey(o, options?.idempotencyKey),
        path: { graph_id: graphId },
        body,
      })
    )
    return this.requireResult('Compute metrics', envelope.result)
  }

  // ── Period close ────────────────────────────────────────────────────

  /** Close status for all schedules in a fiscal period. */
  async getPeriodCloseStatus(
    graphId: string,
    periodStart: string,
    periodEnd: string,
    options?: EntityScopeOptions
  ): Promise<LedgerPeriodCloseStatus | null> {
    return this.gqlQuery(
      graphId,
      GetLedgerPeriodCloseStatusDocument,
      { periodStart, periodEnd, entityId: options?.entityId ?? null },
      'Get period close status',
      (data) => data.periodCloseStatus
    )
  }

  /** All draft entries in a period, fully expanded for review pre-close. */
  async listPeriodDrafts(
    graphId: string,
    period: string,
    options?: EntityScopeOptions
  ): Promise<LedgerPeriodDrafts | null> {
    return this.gqlQuery(
      graphId,
      GetLedgerPeriodDraftsDocument,
      { period, entityId: options?.entityId ?? null },
      'List period drafts',
      (data) => data.periodDrafts
    )
  }

  /**
   * Idempotently create (or refresh) a draft closing entry from a
   * schedule for a period.
   *
   * Routes through `create-event-block` with
   * `event_type='schedule_entry_due'`. Returns the EventBlockEnvelope —
   * the underlying handler is idempotent and dispatches to one of
   * created / unchanged / regenerated / removed / skipped internally.
   */
  async createClosingEntry(
    graphId: string,
    structureId: string,
    postingDate: string,
    periodStart: string,
    periodEnd: string,
    memo?: string
  ): Promise<EventBlockEnvelope> {
    const body: CreateEventBlockRequest = {
      event_type: 'schedule_entry_due',
      event_category: 'recognition',
      // Always 'schedule' — this op is schedule-driven by definition.
      source: 'schedule',
      occurred_at: `${postingDate}T00:00:00Z`,
      apply_handlers: true,
      metadata: {
        schedule_id: structureId,
        posting_date: postingDate,
        period_start: periodStart,
        period_end: periodEnd,
        memo: memo ?? null,
      },
    }
    const envelope = await this.callOperation('Create closing entry', (o) =>
      createEventBlock({ ...o, path: { graph_id: graphId }, body })
    )
    return this.requireResult('Create closing entry', envelope.result)
  }

  // ── Closing book ───────────────────────────────────────────────────

  /** Grouped closing book structures for the close-screen sidebar. */
  async getClosingBookStructures(
    graphId: string,
    options?: EntityScopeOptions
  ): Promise<LedgerClosingBookStructures | null> {
    return this.gqlQuery(
      graphId,
      GetLedgerClosingBookStructuresDocument,
      { entityId: options?.entityId ?? null },
      'Get closing book structures',
      (data) => data.closingBookStructures
    )
  }

  // ── Fiscal Calendar ────────────────────────────────────────────────

  /**
   * Current fiscal calendar state — pointers, gap, closeable status — for the
   * group parent, or for the entity `entityId` names.
   */
  async getFiscalCalendar(
    graphId: string,
    options?: EntityScopeOptions
  ): Promise<LedgerFiscalCalendar | null> {
    return this.gqlQuery(
      graphId,
      GetLedgerFiscalCalendarDocument,
      { entityId: options?.entityId ?? null },
      'Get fiscal calendar',
      (data) => data.fiscalCalendar
    )
  }

  /** One-time ledger initialization — seed fiscal calendar + periods. */
  async initializeLedger(
    graphId: string,
    options?: InitializeLedgerOptions
  ): Promise<InitializeLedgerResult> {
    const body: InitializeLedgerRequest = {
      entity_id: options?.entityId ?? null,
      closed_through: options?.closedThrough ?? null,
      fiscal_year_start_month: options?.fiscalYearStartMonth,
      earliest_data_period: options?.earliestDataPeriod ?? null,
      auto_seed_schedules: options?.autoSeedSchedules,
      note: options?.note ?? null,
    }
    const envelope = await this.callOperation('Initialize ledger', (o) =>
      initializeLedger({ ...o, path: { graph_id: graphId }, body })
    )
    const raw = envelope.result as unknown as RawInitializeLedgerResult
    return {
      fiscalCalendar: rawFiscalCalendarToCamel(raw.fiscal_calendar),
      periodsCreated: raw.periods_created ?? 0,
      warnings: raw.warnings ?? [],
    }
  }

  // ── Chart of Accounts ──────────────────────────────────────────────

  /** Shipped chart-of-accounts templates for `initializeChartOfAccounts`. */
  async listChartTemplates(graphId: string): Promise<LedgerChartTemplate[]> {
    return this.gqlQuery(
      graphId,
      ListChartTemplatesDocument,
      undefined,
      'List chart templates',
      (data) => data.chartTemplates
    )
  }

  /**
   * One-time chart of accounts from a shipped template — the fresh-company
   * path to native books. Refused (409) once the graph has any chart of
   * accounts; a QuickBooks-synced tenant never needs this. Customize the
   * result with `updateTaxonomyBlock`.
   */
  async initializeChartOfAccounts(
    graphId: string,
    template: ChartTemplateKey,
    options?: InitializeChartOfAccountsOptions
  ): Promise<InitializeChartOfAccountsResult> {
    const body: InitializeChartOfAccountsRequest = {
      template,
      entity_id: options?.entityId ?? null,
      // The option stays a string; the server refuses a form outside its list.
      entity_type: (options?.entityType ?? null) as InitializeChartOfAccountsRequest['entity_type'],
      name: options?.name ?? null,
    }
    const envelope = await this.callOperation('Initialize chart of accounts', (o) =>
      initializeChartOfAccounts({ ...o, path: { graph_id: graphId }, body })
    )
    const raw = envelope.result as unknown as InitializeChartOfAccountsResponse
    return {
      taxonomyId: raw.taxonomy_id,
      name: raw.name,
      template: raw.template,
      entityType: raw.entity_type,
      elementsCreated: raw.elements_created,
      mappingsCreated: raw.mappings_created,
      frameworks: raw.frameworks ?? [],
      unresolved: raw.unresolved ?? [],
    }
  }

  /** Set the user-controlled close target (YYYY-MM). */
  async setCloseTarget(
    graphId: string,
    period: string,
    note?: string | null,
    options?: EntityScopeOptions
  ): Promise<LedgerFiscalCalendar> {
    const body: SetCloseTargetOperation = {
      period,
      note: note ?? null,
      entity_id: options?.entityId ?? null,
    }
    const envelope = await this.callOperation('Set close target', (o) =>
      setCloseTarget({ ...o, path: { graph_id: graphId }, body })
    )
    return rawFiscalCalendarToCamel(envelope.result as unknown as RawFiscalCalendar)
  }

  /**
   * Move the calendar's first open month (YYYY-MM), allowed only until the
   * entity's first close. Earlier opens months back to it; later removes the
   * leading months, refused while they hold any entry.
   */
  async changeCalendarStart(
    graphId: string,
    firstOpenPeriod: string,
    options?: ChangeCalendarStartOptions
  ): Promise<ChangeCalendarStartResult> {
    const body: ChangeCalendarStartRequest = {
      first_open_period: firstOpenPeriod,
      entity_id: options?.entityId ?? null,
      note: options?.note ?? null,
    }
    const envelope = await this.callOperation('Change calendar start', (o) =>
      changeCalendarStart({ ...o, path: { graph_id: graphId }, body })
    )
    const raw = envelope.result as unknown as {
      fiscal_calendar: RawFiscalCalendar
      periods_created?: number
      periods_removed?: number
    }
    return {
      fiscalCalendar: rawFiscalCalendarToCamel(raw.fiscal_calendar),
      periodsCreated: raw.periods_created ?? 0,
      periodsRemoved: raw.periods_removed ?? 0,
    }
  }

  /**
   * Close a fiscal period — the final commit action — on the group parent,
   * or on the entity `entityId` names. Each entity closes on its own.
   */
  async closePeriod(
    graphId: string,
    period: string,
    options?: ClosePeriodOptions
  ): Promise<ClosePeriodResult> {
    const body: ClosePeriodOperation = {
      period,
      entity_id: options?.entityId ?? null,
      note: options?.note ?? null,
      allow_stale_sync: options?.allowStaleSync,
      allow_stranded_obligations: options?.allowStrandedObligations,
      allow_unreconciled_accounts: options?.allowUnreconciledAccounts,
      allow_reconciling_items: options?.allowReconcilingItems,
      allow_unposted_source_events: options?.allowUnpostedSourceEvents,
      allow_unexplained_residuals: options?.allowUnexplainedResiduals,
      allow_held_bank_lines: options?.allowHeldBankLines,
      allow_schedule_mismatches: options?.allowScheduleMismatches,
    }
    const envelope = await this.callOperation('Close period', (o) =>
      closePeriod({ ...o, path: { graph_id: graphId }, body })
    )
    const raw = envelope.result as unknown as RawClosePeriodResult
    return {
      period: raw.period,
      entriesPosted: raw.entries_posted ?? 0,
      entriesPublishedToQb: raw.entries_published_to_qb ?? 0,
      entriesPostedLocally: raw.entries_posted_locally ?? 0,
      targetAutoAdvanced: raw.target_auto_advanced ?? false,
      fiscalCalendar: rawFiscalCalendarToCamel(raw.fiscal_calendar),
      ruleSummary: raw.rule_summary ?? null,
      evaluatedStructureIds: raw.evaluated_structure_ids ?? [],
      statementsStamped: raw.statements_stamped ?? false,
      statementStampNote: raw.statement_stamp_note ?? null,
      stampedStatementSets: raw.stamped_statement_sets ?? {},
      statementRuleSummary: raw.statement_rule_summary ?? null,
      shadow: raw.shadow ?? false,
      entriesShadowed: raw.entries_shadowed ?? 0,
      gateFindings: raw.gate_findings ?? [],
      gateFindingCounts: raw.gate_finding_counts ?? {},
    }
  }

  /** Reopen a closed fiscal period. Requires a reason for the audit log. */
  async reopenPeriod(
    graphId: string,
    period: string,
    reason: string,
    note?: string | null,
    options?: EntityScopeOptions
  ): Promise<LedgerFiscalCalendar> {
    const body: ReopenPeriodOperation = {
      period,
      reason,
      note: note ?? null,
      entity_id: options?.entityId ?? null,
    }
    const envelope = await this.callOperation('Reopen period', (o) =>
      reopenPeriod({ ...o, path: { graph_id: graphId }, body })
    )
    return rawFiscalCalendarToCamel(envelope.result as unknown as RawFiscalCalendar)
  }

  // ── Reconciliations ─────────────────────────────────────────────────

  /**
   * Every reconciliation block's standing at a period end (YYYY-MM). A block
   * not yet compared for the period reads `not_started`.
   */
  async listReconciliations(
    graphId: string,
    period: string,
    options?: EntityScopeOptions
  ): Promise<LedgerReconciliationList | null> {
    return this.gqlQuery(
      graphId,
      ListLedgerReconciliationsDocument,
      { period, entityId: options?.entityId ?? null },
      'List reconciliations',
      (data) => data.reconciliations
    )
  }

  /**
   * What changed on a reconciling item (a posted event whose source payload
   * changed afterwards) and what each treatment would do. Writes nothing.
   * List the items with `listEventBlocks(graphId, { isReconcilingItem: true })`.
   */
  async previewReconcilingItem(graphId: string, eventId: string): Promise<ReconcilingItemPlan> {
    const envelope = await this.callOperation('Preview reconciling item', (o) =>
      previewReconcilingItem({ ...o, path: { graph_id: graphId }, body: { event_id: eventId } })
    )
    return this.requireResult('Preview reconciling item', envelope.result)
  }

  /**
   * Decide one reconciling item: `restate` the affected months, `catch_up`
   * with an entry in the open period, or `acknowledge` that it was handled
   * elsewhere (a note is required). Omit `disposition` to take the default
   * the preview reports. Pass the preview's `drift_detected_at` as
   * `expected_drift_detected_at`: the resolution is refused when the item
   * was flagged again since, and must be previewed again.
   */
  async resolveReconcilingItem(
    graphId: string,
    body: ResolveReconcilingItemRequest
  ): Promise<ResolveReconcilingItemResponse> {
    const envelope = await this.callOperation('Resolve reconciling item', (o) =>
      resolveReconcilingItem({ ...o, path: { graph_id: graphId }, body })
    )
    return this.requireResult('Resolve reconciling item', envelope.result)
  }

  /**
   * Draft the closing entry of every matured schedule obligation, including
   * ones promoted earlier and never drafted. The drafts post when the period
   * closes. Safe to repeat.
   */
  async promoteObligations(
    graphId: string,
    body: PromoteObligationsRequest = {}
  ): Promise<PromoteObligationsResponse> {
    const envelope = await this.callOperation('Promote obligations', (o) =>
      promoteObligations({ ...o, path: { graph_id: graphId }, body })
    )
    return this.requireResult('Promote obligations', envelope.result)
  }

  /** Compare the ledger with something outside it. Records nothing. */
  async previewReconciliations(
    graphId: string,
    period: string,
    options?: PreviewReconciliationsOptions
  ): Promise<LedgerReconciliationPreview> {
    const body: PreviewReconciliationsRequest = {
      period,
      method: options?.method,
      include_tied: options?.includeTied,
      entity_id: options?.entityId ?? null,
    }
    const envelope = await this.callOperation('Preview reconciliations', (o) =>
      previewReconciliations({ ...o, path: { graph_id: graphId }, body })
    )
    return reconciliationPreviewToCamel(envelope.result as unknown as ReconciliationPreviewResponse)
  }

  /**
   * Run every reconciliation that applies at a period end and record each
   * result on its block. `notes` names any check that could not run.
   */
  async refreshReconciliations(
    graphId: string,
    period: string,
    options?: EntityScopeOptions
  ): Promise<LedgerReconciliationList> {
    const body: RefreshReconciliationsRequest = { period, entity_id: options?.entityId ?? null }
    const envelope = await this.callOperation('Refresh reconciliations', (o) =>
      refreshReconciliations({ ...o, path: { graph_id: graphId }, body })
    )
    return reconciliationListToCamel(envelope.result as unknown as ReconciliationListResponse)
  }

  /**
   * Record a statement's ending balance for an account and reconcile the
   * account to it for the period the statement ends in. Writes no books.
   */
  async recordStatementBalance(
    graphId: string,
    input: RecordStatementBalanceInput
  ): Promise<LedgerReconciliation> {
    const body: RecordStatementBalanceRequest = {
      element_id: input.elementId,
      entity_id: input.entityId ?? null,
      as_of: input.asOf,
      balance: input.balance,
      document_id: input.documentId ?? null,
      note: input.note ?? null,
    }
    const envelope = await this.callOperation('Record statement balance', (o) =>
      recordStatementBalance({ ...o, path: { graph_id: graphId }, body })
    )
    return reconciliationSummaryToCamel(envelope.result as unknown as ReconciliationSummary)
  }

  /** Change how much the close cares about one reconciliation. */
  async setReconciliationPolicy(
    graphId: string,
    structureId: string,
    changes: ReconciliationPolicyChanges
  ): Promise<LedgerReconciliationPolicy> {
    const body: SetReconciliationPolicyRequest = {
      structure_id: structureId,
      required_for_close: changes.requiredForClose,
      materiality: changes.materiality,
      review_required: changes.reviewRequired,
      separate_reviewer: changes.separateReviewer,
      statement_cycle: changes.statementCycle,
    }
    const envelope = await this.callOperation('Set reconciliation policy', (o) =>
      setReconciliationPolicy({ ...o, path: { graph_id: graphId }, body })
    )
    const raw = envelope.result as unknown as ReconciliationPolicyResponse
    return {
      structureId: raw.structure_id,
      requiredForClose: raw.required_for_close,
      materiality: raw.materiality,
      reviewRequired: raw.review_required,
      separateReviewer: raw.separate_reviewer,
      statementCycle: raw.statement_cycle ?? null,
    }
  }

  /**
   * Sign off a reconciled period as its reviewer. Only a member of the graph
   * can; a later change to any balance lapses the sign-off.
   */
  async signOffReconciliation(
    graphId: string,
    structureId: string,
    period: string,
    note?: string | null
  ): Promise<LedgerReconciliation> {
    const body: SignOffReconciliationRequest = {
      structure_id: structureId,
      period,
      note: note ?? null,
    }
    const envelope = await this.callOperation('Sign off reconciliation', (o) =>
      signOffReconciliation({ ...o, path: { graph_id: graphId }, body })
    )
    return reconciliationSummaryToCamel(envelope.result as unknown as ReconciliationSummary)
  }

  // ── Journal entries (native accounting writes) ──────────────────────

  /**
   * Create a journal entry with balanced line items (DR=CR enforced).
   *
   * Routes through `create-event-block` with
   * `event_type='journal_entry_recorded'` — the Python handler forwards
   * to the internal journal-entry command. Defaults to `status='draft'`;
   * pass `status='posted'` for historical data imports.
   *
   * Supply `idempotencyKey` to make the call safe to retry — replays
   * within 24 hours return the same envelope. Reusing the key with a
   * different body returns HTTP 409.
   *
   * Returns the EventBlockEnvelope (event row fields); query the ledger
   * separately if you need the resulting entry_id.
   */
  async createJournalEntry(
    graphId: string,
    options: CreateJournalEntryOptions
  ): Promise<EventBlockEnvelope> {
    const body: CreateEventBlockRequest = {
      event_type: 'journal_entry_recorded',
      event_category: 'adjustment',
      source: options.source ?? 'manual',
      occurred_at: `${options.postingDate}T00:00:00Z`,
      apply_handlers: true,
      ...(options.entityId ? { entity_id: options.entityId } : {}),
      metadata: {
        posting_date: options.postingDate,
        memo: options.memo,
        line_items: options.lineItems.map((li) => ({
          element_id: li.elementId,
          debit_amount: li.debitAmount,
          credit_amount: li.creditAmount,
          description: li.description ?? null,
          ...(li.flowQname ? { flow_qname: li.flowQname } : {}),
        })),
        type: options.type ?? 'standard',
        status: options.status ?? 'draft',
        transaction_id: options.transactionId ?? null,
        ...(options.adjustmentKind ? { adjustment_kind: options.adjustmentKind } : {}),
        ...(options.adjustsEntityId ? { adjusts_entity_id: options.adjustsEntityId } : {}),
        ...(typeof options.publishToSource === 'boolean'
          ? { publish_to_source: options.publishToSource }
          : {}),
        ...(options.resolvesReconcilingItems
          ? {
              resolves_reconciling_items: options.resolvesReconcilingItems.map((item) =>
                typeof item === 'string'
                  ? item
                  : {
                      event_id: item.eventId,
                      expected_drift_detected_at: item.expectedDriftDetectedAt ?? null,
                    }
              ),
            }
          : {}),
      },
    }
    const envelope = await this.callOperation('Create journal entry', (o) =>
      createEventBlock({
        ...withIdempotencyKey(o, options.idempotencyKey),
        path: { graph_id: graphId },
        body,
      })
    )
    return this.requireResult('Create journal entry', envelope.result)
  }

  /**
   * Update a draft journal entry, or re-tag any entry's flows.
   *
   * `line_flows` sets the cash flow row of the named lines in place — on a
   * posted entry too, closed month included, since a flow moves no balance;
   * the lines on the other side of the entry follow. It is the only change
   * a posted entry accepts; everything else there is a reversal.
   */
  async updateJournalEntry(
    graphId: string,
    body: UpdateJournalEntryRequest
  ): Promise<JournalEntryResponse> {
    const envelope = await this.callOperation('Update journal entry', (o) =>
      updateJournalEntry({ ...o, path: { graph_id: graphId }, body })
    )
    return this.requireResult('Update journal entry', envelope.result)
  }

  /** Hard-delete a draft journal entry. Posted entries must be reversed. */
  async deleteJournalEntry(graphId: string, entryId: string): Promise<DeleteResult> {
    const body: DeleteJournalEntryRequest = { entry_id: entryId }
    const envelope = await this.callOperation('Delete journal entry', (o) =>
      deleteJournalEntry({ ...o, path: { graph_id: graphId }, body })
    )
    return (envelope.result ?? { deleted: true }) as DeleteResult
  }

  /**
   * Reverse a posted journal entry — creates an offsetting entry and marks
   * the original as reversed.
   *
   * Routes through `create-event-block` with
   * `event_type='journal_entry_reversed'`. `source` defaults to `'manual'`
   * — sync adapters override. Without a `postingDate` the reversal posts on
   * today's date in the caller's local time zone.
   */
  async reverseJournalEntry(
    graphId: string,
    entryId: string,
    options?: {
      postingDate?: string | null
      memo?: string | null
      reason?: string | null
      source?: string
    }
  ): Promise<EventBlockEnvelope> {
    // The server dates the reversal by `occurred_at`'s day when no posting
    // date is given, and cannot know the caller's zone: send the caller's
    // own calendar day, not the UTC one.
    const occurredDate = options?.postingDate ?? localDate(new Date())
    const body: CreateEventBlockRequest = {
      event_type: 'journal_entry_reversed',
      event_category: 'adjustment',
      source: options?.source ?? 'manual',
      occurred_at: `${occurredDate}T00:00:00Z`,
      apply_handlers: true,
      metadata: {
        entry_id: entryId,
        posting_date: options?.postingDate ?? null,
        memo: options?.memo ?? null,
        reason: options?.reason ?? null,
      },
    }
    const envelope = await this.callOperation('Reverse journal entry', (o) =>
      createEventBlock({ ...o, path: { graph_id: graphId }, body })
    )
    return this.requireResult('Reverse journal entry', envelope.result)
  }

  /**
   * Record the balance sheet an entity's books start from: one balance per
   * balance-sheet account, in cents, in the account's normal direction. It
   * posts as one `opening` entry dated the day before the first fiscal
   * month, so every month's opening balances include it and no month's
   * activity does. `equity_element_id` (usually Opening Balance Equity) takes
   * any difference between debits and credits; unbalanced balances without
   * one are refused. Recording again replaces the entry until the entity's
   * first close.
   */
  async recordOpeningBalance(
    graphId: string,
    body: RecordOpeningBalanceRequest
  ): Promise<JournalEntryResponse> {
    const envelope = await this.callOperation('Record opening balance', (o) =>
      recordOpeningBalance({ ...o, path: { graph_id: graphId }, body })
    )
    return this.requireResult('Record opening balance', envelope.result)
  }

  /**
   * Draft a month's consolidating entries in the group's consolidation
   * entity, replacing the drafts the engine wrote for it before; the
   * consolidation entity's close posts them. `period` is `YYYY-MM`. A
   * residual or a disagreement comes back beside the drafts, never plugged;
   * a closed month comes back `closed`, with nothing written.
   */
  async proposeConsolidationEntries(
    graphId: string,
    period: string
  ): Promise<ProposeConsolidationEntriesResponse> {
    const envelope = await this.callOperation('Propose consolidation entries', (o) =>
      proposeConsolidationEntries({ ...o, path: { graph_id: graphId }, body: { period } })
    )
    return this.requireResult('Propose consolidation entries', envelope.result)
  }

  /**
   * Set the outside owners' share of a member's result for one month in
   * place of the pro-rata share: `amount` in cents (negative for a share of
   * a loss) or `percentage` of the month's result, with the `basis`.
   * `clear: true` removes it. Only for a member consolidated in full.
   */
  async setAllocationOverride(
    graphId: string,
    body: SetAllocationOverrideRequest
  ): Promise<AllocationOverrideResponse> {
    const envelope = await this.callOperation('Set allocation override', (o) =>
      setAllocationOverride({ ...o, path: { graph_id: graphId }, body })
    )
    return this.requireResult('Set allocation override', envelope.result)
  }

  /**
   * The outside owners' share of a member's result for one month: the
   * pro-rata figure, the override if one is set, and the share the
   * consolidating entries use. Null when the ledger is not initialized.
   */
  async getAllocationShare(
    graphId: string,
    entityId: string,
    period: string
  ): Promise<LedgerAllocationShare | null> {
    return this.gqlQuery(
      graphId,
      GetLedgerAllocationShareDocument,
      { entityId, period },
      'Get allocation share',
      (data) => data.allocationShare ?? null
    )
  }

  /** Every month a member's allocation override is set for, oldest first. */
  async listAllocationOverrides(
    graphId: string,
    entityId: string
  ): Promise<LedgerAllocationOverride[]> {
    const list = await this.gqlQuery(
      graphId,
      ListLedgerAllocationOverridesDocument,
      { entityId },
      'List allocation overrides',
      (data) => data.allocationOverrides
    )
    return list?.overrides ?? []
  }

  /**
   * Record a member the parent bought from its outside owners: the
   * consideration paid the sellers, in cents, with the basis, and optionally
   * the outside owners' fair value and fair-value step-ups. Writes a draft in
   * the consolidation entity that its close posts; the excess over the
   * parent's share of the member's equity at acquisition goes to the
   * step-ups and goodwill. A bargain purchase needs `confirm_bargain_purchase`.
   */
  async recordAcquisition(
    graphId: string,
    body: RecordAcquisitionRequest
  ): Promise<AcquisitionResponse> {
    const envelope = await this.callOperation('Record acquisition', (o) =>
      recordAcquisition({ ...o, path: { graph_id: graphId }, body })
    )
    return this.requireResult('Record acquisition', envelope.result)
  }

  /**
   * Record the parent buying more of a member from its outside owners,
   * staying on full consolidation: the share it holds from `period` and the
   * price paid, in cents, with the basis. Sets the member's share from that
   * month and writes a draft in the consolidation entity that its close
   * posts — an equity transaction under ASC 810, never a gain or loss.
   */
  async recordOwnershipChange(
    graphId: string,
    body: RecordOwnershipChangeRequest
  ): Promise<OwnershipChangeResponse> {
    const envelope = await this.callOperation('Record ownership change', (o) =>
      recordOwnershipChange({ ...o, path: { graph_id: graphId }, body })
    )
    return this.requireResult('Record ownership change', envelope.result)
  }

  /**
   * Record a member's leaving the group once `left_on` is set on it: what the
   * parent received for its shares in cents (0 for a dissolution) and the
   * basis. Writes a draft in the consolidation entity, dated the first day of
   * the month after the member's last, that its close posts: what the entity
   * still held for the member is taken off, a member in full has its results
   * put back into the group's equity, and the difference is the gain or loss
   * on its leaving — the group's adjustment to the parent's own gain (ASC 810).
   */
  async recordDeconsolidation(
    graphId: string,
    body: RecordDeconsolidationRequest
  ): Promise<DeconsolidationResponse> {
    const envelope = await this.callOperation('Record deconsolidation', (o) =>
      recordDeconsolidation({ ...o, path: { graph_id: graphId }, body })
    )
    return this.requireResult('Record deconsolidation', envelope.result)
  }

  // ── Event blocks (generic preview + status transitions) ──────────────

  /**
   * Create an event block directly. Use for support-class events
   * (`event_class: 'support'`) with categories `approval`, `control`,
   * `reconciliation`, or `inquiry`, which the specialized helpers don't
   * cover. Economic events should generally go through
   * `createJournalEntry`, `createClosingEntry`, etc., but this works for
   * those too.
   *
   * Supply `idempotencyKey` to make the call safe to retry — replays
   * within 24 hours return the same envelope.
   */
  async createEventBlock(
    graphId: string,
    body: CreateEventBlockRequest,
    idempotencyKey?: string
  ): Promise<EventBlockEnvelope> {
    const envelope = await this.callOperation('Create event block', (o) =>
      createEventBlock({
        ...withIdempotencyKey(o, idempotencyKey),
        path: { graph_id: graphId },
        body,
      })
    )
    return this.requireResult('Create event block', envelope.result)
  }

  /**
   * Dry-run an event block — resolve the handler, evaluate metadata, and
   * return the planned GL rows without writing anything. Companion to
   * `createJournalEntry` / `reverseJournalEntry` / `createClosingEntry` /
   * `disposeSchedule`: pass the same body you'd send to those methods
   * (the underlying `CreateEventBlockRequest`) and inspect what the
   * handler would do.
   */
  async previewEventBlock(
    graphId: string,
    body: CreateEventBlockRequest
  ): Promise<PreviewEventBlockResponse> {
    const envelope = await this.callOperation('Preview event block', (o) =>
      previewEventBlock({ ...o, path: { graph_id: graphId }, body })
    )
    return this.requireResult('Preview event block', envelope.result)
  }

  /**
   * Apply a status transition and/or field corrections to an existing
   * event block. Use for posting drafts (`classified` → `committed` →
   * `fulfilled`), voiding, superseding (correction chains), or patching
   * `description` / `effective_at` / `metadata`.
   */
  async updateEventBlock(
    graphId: string,
    body: UpdateEventBlockRequest
  ): Promise<EventBlockEnvelope> {
    const envelope = await this.callOperation('Update event block', (o) =>
      updateEventBlock({ ...o, path: { graph_id: graphId }, body })
    )
    return this.requireResult('Update event block', envelope.result)
  }

  // ── Agents (REA counterparties) ───────────────────────────────────────

  /**
   * Create an agent — REA counterparty (customer, vendor, employee, etc.)
   * referenced by event blocks via `agent_id`. `(source, external_id)` is
   * unique when `external_id` is provided, so external-source ingestion is
   * idempotent at the DB level.
   */
  async createAgent(
    graphId: string,
    body: CreateAgentRequest,
    idempotencyKey?: string
  ): Promise<LedgerAgentResponse> {
    const envelope = await this.callOperation('Create agent', (o) =>
      createAgent({ ...withIdempotencyKey(o, idempotencyKey), path: { graph_id: graphId }, body })
    )
    return this.requireResult('Create agent', envelope.result)
  }

  /**
   * Update an agent. `metadata_patch` is a partial merge into the existing
   * metadata object; all other fields replace. `classification_element_id`
   * sets the account its bank lines are suggested (an empty string clears
   * it) and `classification_mode: 'always_ask'` stops suggesting one; its
   * open lines are re-suggested at once. Each entity keeps its own default:
   * `classification_entity_id` names the one these are for, omitted the group
   * parent.
   */
  async updateAgent(graphId: string, body: UpdateAgentRequest): Promise<LedgerAgentResponse> {
    const envelope = await this.callOperation('Update agent', (o) =>
      updateAgent({ ...o, path: { graph_id: graphId }, body })
    )
    return this.requireResult('Update agent', envelope.result)
  }

  /**
   * Give each counterparty with committed bank lines and no default the
   * account most of its lines went to, and re-suggest its open lines. Run
   * once on books classified before defaults were learned; `dryRun` reports
   * without writing.
   */
  async learnClassificationDefaults(
    graphId: string,
    options?: { dryRun?: boolean }
  ): Promise<LearnClassificationDefaultsResponse> {
    const envelope = await this.callOperation('Learn classification defaults', (o) =>
      learnClassificationDefaults({
        ...o,
        path: { graph_id: graphId },
        body: { dry_run: options?.dryRun ?? false },
      })
    )
    return this.requireResult('Learn classification defaults', envelope.result)
  }

  /**
   * Take the suggestion on every open bank line the filters select, oldest
   * first, through the same update a single line goes through; `commit`
   * posts them too. A line that cannot be taken comes back `skipped` with
   * its reason, never forced. `dry_run` counts without writing, `limit`
   * bounds a call and `truncated` says more matched; explicit `event_ids`
   * from a multi-select are each answered.
   */
  async acceptSuggestions(
    graphId: string,
    body: AcceptSuggestionsRequest = {}
  ): Promise<AcceptSuggestionsResponse> {
    const envelope = await this.callOperation('Accept suggestions', (o) =>
      acceptSuggestions({ ...o, path: { graph_id: graphId }, body })
    )
    return this.requireResult('Accept suggestions', envelope.result)
  }

  /**
   * How one month's bank lines were classified, per suggestion source:
   * taken as suggested, overridden, split, or chosen with no suggestion to
   * take, and the share that needed a person's choice. `period` is
   * `YYYY-MM` over the lines' own dates; `options.entityId` defaults to
   * the group parent. Lines posted before outcomes were recorded are
   * `unstamped`, outside the share.
   */
  async getClassificationStats(
    graphId: string,
    period: string,
    options?: { entityId?: string | null }
  ): Promise<LedgerClassificationStats | null> {
    return this.gqlQuery(
      graphId,
      ClassificationStatsDocument,
      { period, entityId: options?.entityId ?? null },
      'Classification stats',
      (data) => data.classificationStats
    )
  }

  // ── Event handlers (DSL handler registry) ────────────────────────────

  /**
   * Register a tenant-configurable event handler — DSL row in the
   * `event_handlers` table that drives `create-event-block` for event
   * types not covered by a Python handler. Match selectors plus a
   * `transaction_template` describing the GL rows to produce.
   */
  async createEventHandler(
    graphId: string,
    body: CreateEventHandlerRequest
  ): Promise<EventHandlerResponse> {
    const envelope = await this.callOperation('Create event handler', (o) =>
      createEventHandler({ ...o, path: { graph_id: graphId }, body })
    )
    return this.requireResult('Create event handler', envelope.result)
  }

  /**
   * The graph's event handlers, highest priority first, active or not.
   * `awaitingApproval: true` narrows to the AI's suggestions no one has
   * approved; `false` to everything else.
   */
  async listEventHandlers(
    graphId: string,
    options?: {
      eventType?: string
      isActive?: boolean
      awaitingApproval?: boolean
      limit?: number
      offset?: number
    }
  ): Promise<LedgerEventHandler[]> {
    const list = await this.gqlQuery(
      graphId,
      ListLedgerEventHandlersDocument,
      {
        eventType: options?.eventType ?? null,
        isActive: options?.isActive ?? null,
        awaitingApproval: options?.awaitingApproval ?? null,
        limit: options?.limit ?? 100,
        offset: options?.offset ?? 0,
      },
      'List event handlers',
      (data) => data.eventHandlers
    )
    return list?.eventHandlers ?? []
  }

  /** One event handler, or null. */
  async getEventHandler(graphId: string, id: string): Promise<LedgerEventHandler | null> {
    return this.gqlQuery(
      graphId,
      GetLedgerEventHandlerDocument,
      { id },
      'Get event handler',
      (data) => data.eventHandler ?? null
    )
  }

  /**
   * Update a registered event handler. Pass `approve: true` with
   * `expected_updated_at` (the handler's `updatedAt` as the person saw it) to
   * approve an AI-suggested handler; the API answers 409 if it changed since.
   * A person's action: through an AI client it is refused.
   */
  async updateEventHandler(
    graphId: string,
    body: UpdateEventHandlerRequest
  ): Promise<EventHandlerResponse> {
    const envelope = await this.callOperation('Update event handler', (o) =>
      updateEventHandler({ ...o, path: { graph_id: graphId }, body })
    )
    return this.requireResult('Update event handler', envelope.result)
  }

  // ── Financial statements ─────────────────────────────────────────────

  /**
   * Live financial statement — rendered from the ledger (the extensions
   * database, no graph materialization) for an explicit period window (or
   * fiscal year), without a persisted Report row. Useful for ad-hoc
   * previews and dashboards. `scope` is `entity` (one entity's books, the
   * default), `combined` (on the group parent, every member consolidated in
   * full, summed) or `consolidated` (that sum plus the consolidation
   * entity's eliminations and noncontrolling interest); `consolidated: true`
   * is the older spelling of `scope: 'consolidated'`. Refused on shared
   * repositories, which use `financialStatementAnalysis`.
   */
  async liveFinancialStatement(
    graphId: string,
    body: LiveFinancialStatementRequest
  ): Promise<LiveFinancialStatementResponse> {
    const envelope = await this.callOperation('Live financial statement', (o) =>
      liveFinancialStatement({ ...o, path: { graph_id: graphId }, body })
    )
    return this.requireResult('Live financial statement', envelope.result)
  }

  /**
   * The group's statement for one window with the entity as the column:
   * each member consolidated in full, their combined sum, the consolidation
   * entity's adjustments, the consolidated total, and each equity-method or
   * cost member beside the sum. Read on the group parent.
   */
  async consolidationWorksheet(
    graphId: string,
    body: ConsolidationWorksheetRequest
  ): Promise<ConsolidationWorksheetResponse> {
    const envelope = await this.callOperation('Consolidation worksheet', (o) =>
      consolidationWorksheet({ ...o, path: { graph_id: graphId }, body })
    )
    return this.requireResult('Consolidation worksheet', envelope.result)
  }

  /**
   * The consolidating entries a group's month needs, computed from the books
   * and posting nothing: each kind and member brought to its month-end
   * balance, less what the consolidation entity already holds. `period` is
   * `YYYY-MM`.
   */
  async previewConsolidationEntries(
    graphId: string,
    period: string
  ): Promise<PreviewConsolidationEntriesResponse> {
    const envelope = await this.callOperation('Preview consolidation entries', (o) =>
      previewConsolidationEntries({ ...o, path: { graph_id: graphId }, body: { period } })
    )
    return this.requireResult('Preview consolidation entries', envelope.result)
  }

  /**
   * Read a rendered statement from the graph (Structure → FactSet → Fact).
   * On shared-repo graphs (e.g. SEC), pass `ticker` and the server resolves
   * the latest filing, narrowed by `fiscal_year` + `period_type`, or pass a
   * `report_id`. On tenant graphs `report_id` is required and the ledger
   * must have been materialized to the graph.
   */
  async financialStatementAnalysis(
    graphId: string,
    body: FinancialStatementAnalysisRequest
  ): Promise<FinancialStatementAnalysisResponse> {
    const envelope = await this.callOperation('Financial statement analysis', (o) =>
      financialStatementAnalysis({ ...o, path: { graph_id: graphId }, body })
    )
    return this.requireResult('Financial statement analysis', envelope.result)
  }

  // ── Fact grid (graph-backed analytical query) ─────────────────────

  /**
   * Build a multi-dimensional fact grid against the graph schema.
   *
   * Runs against LadybugDB (not the extensions OLTP database) and returns
   * a deduplicated pivot table of XBRL facts. Works for both roboledger
   * tenant graphs (after materialization) and the SEC shared repository.
   */
  async buildFactGrid(graphId: string, body: CreateViewRequest): Promise<ViewResponse> {
    const envelope = await this.callOperation('Build fact grid', (o) =>
      buildFactGrid({ ...o, path: { graph_id: graphId }, body })
    )
    return this.requireResult('Build fact grid', envelope.result)
  }

  // ── Reports, statements, and publish lists ──────────────────────────────

  // ── Internal helpers ────────────────────────────────────────────────

  /**
   * Run a typed GraphQL query against the per-graph endpoint and
   * translate ClientError into a readable facade error.
   */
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
      // graphql-request's overloads don't cleanly resolve for generic
      // helpers wrapping codegen's `Exact<>` var types, so we bypass
      // the typed overload with a narrow cast of `request` itself.
      const data = (await raw.call(client, document, variables)) as TData
      return pick(data)
    } catch (err) {
      if (err instanceof ClientError) {
        throw toGraphQLError(label, err)
      }
      throw err
    }
  }

  // ── Reports ─────────────────────────────────────────────────────────

  /**
   * Generate report facts from the ledger and publish a Report
   * definition. Synchronous — the backend materializes the report
   * inline and this resolves with the published report header.
   */
  async createReport(graphId: string, options: CreateReportOptions): Promise<ReportResponse> {
    const body: CreateReportRequest = {
      name: options.name,
      mapping_id: options.mappingId,
      period_start: options.periodStart,
      period_end: options.periodEnd,
      taxonomy_id: options.taxonomyId ?? 'rs-gaap',
      period_type: options.periodType ?? 'quarterly',
      comparative: options.comparative ?? true,
    }
    if (options.periods && options.periods.length > 0) {
      body.periods = options.periods
    }
    if (options.entityId) {
      body.entity_id = options.entityId
    }
    const envelope = await this.callOperation('Create report', (o) =>
      createReport({ ...o, path: { graph_id: graphId }, body })
    )
    return this.requireResult('Create report', envelope.result)
  }

  /**
   * List reports for a graph (includes received shared reports).
   *
   * `lifecycle` defaults to `CURRENT`, which leaves archived reports out;
   * `ARCHIVED` returns only those, `ALL` every report.
   *
   * `structures: true` also returns each report's sections. They are left out
   * by default (each report's `structures` is then an empty array): a received
   * report brings about a hundred, so a list that only names its reports
   * should not carry them. One report's sections come from `getReport`.
   */
  async listReports(
    graphId: string,
    options: {
      lifecycle?: ReportLifecycle
      entityId?: string | null
      structures?: boolean
    } = {}
  ): Promise<ReportListItem[]> {
    const list = await this.gqlQuery(
      graphId,
      ListLedgerReportsDocument,
      {
        ...(options.lifecycle ? { lifecycle: options.lifecycle } : {}),
        entityId: options.entityId ?? null,
        ...(options.structures ? { structures: true } : {}),
      },
      'List reports',
      (data) => data.reports
    )
    return (list?.reports ?? []).map((report) => ({
      ...report,
      structures: report.structures ?? [],
    }))
  }

  /** Get a single report with its period list + available structures. */
  async getReport(graphId: string, reportId: string): Promise<Report | null> {
    return this.gqlQuery(
      graphId,
      GetLedgerReportDocument,
      { reportId },
      'Get report',
      (data) => data.report
    )
  }

  /**
   * Rehydrate a Report as a package — Report metadata + N
   * `InformationBlock` envelopes (one per attached FactSet). Drives the
   * package viewer; returns everything needed to render BS + IS (and any
   * other statements the Report generated) without per-section fetches.
   */
  async getReportPackage(graphId: string, reportId: string): Promise<ReportPackage | null> {
    return this.gqlQuery(
      graphId,
      GetLedgerReportPackageDocument,
      { reportId },
      'Get report package',
      (data) => data.reportPackage
    )
  }

  /**
   * Render a financial statement — facts viewed through a structure.
   *
   * @param blockType - income_statement, balance_sheet, cash_flow_statement
   */
  async getStatement(
    graphId: string,
    reportId: string,
    blockType: string
  ): Promise<StatementData | null> {
    return this.gqlQuery(
      graphId,
      GetLedgerStatementDocument,
      { reportId, blockType },
      'Get statement',
      (data) => data.statement
    )
  }

  /**
   * Re-run fact generation for an existing Report against the latest
   * ledger state. Synchronous — resolves with the regenerated report
   * header.
   */
  async regenerateReport(
    graphId: string,
    reportId: string,
    periodStart?: string,
    periodEnd?: string
  ): Promise<ReportResponse> {
    const envelope = await this.callOperation('Regenerate report', (o) =>
      regenerateReport({
        ...o,
        path: { graph_id: graphId },
        body: {
          report_id: reportId,
          period_start: periodStart,
          period_end: periodEnd,
        } as Parameters<typeof regenerateReport>[0]['body'],
      })
    )
    return this.requireResult('Regenerate report', envelope.result)
  }

  /** Delete a report and its generated facts. */
  async deleteReport(graphId: string, reportId: string): Promise<DeleteResult> {
    const envelope = await this.callOperation('Delete report', (o) =>
      deleteReport({ ...o, path: { graph_id: graphId }, body: { report_id: reportId } })
    )
    return (envelope.result ?? { deleted: true }) as DeleteResult
  }

  /**
   * Get a short-lived presigned URL for downloading a published
   * Report's serialization bundle.
   *
   * A download is a read, so this resolves through GraphQL
   * (`reportDownloadUrl`) — the retired `GET .../reports/{id}/download`
   * REST resource is gone. Every flavor resolves to a presigned S3 URL:
   * the holon is stamped at publish time; the Tavi model, the XBRL and the
   * holon with lineage are materialized + cached on first request. The
   * returned `downloadUrl` is valid for
   * `expiresIn` seconds (default 300, max 3600); browser callers
   * navigate to it via `window.location.href` (or an `<a href>` click)
   * to trigger the download — the server-set Content-Disposition forces
   * "attachment" with a versioned filename.
   *
   * Returns `null` when the report doesn't exist. A report that has
   * never been published surfaces a `REPORT_BUNDLE_NOT_AVAILABLE`
   * GraphQL error (regenerate it to produce a bundle).
   *
   * @param graphId Graph identifier owning the Report.
   * @param reportId Report identifier (rpt_-prefixed ULID).
   * @param options.format Serialization flavor — `HOLON_JSONLD` (default, the
   *   holon, the primary serialization), `HOLON_JSONLD_LINEAGE` (the
   *   holon with its `#lineage` graph: the ledger lines, entries and events
   *   behind every frozen figure, for this graph's own members), `DATABOOK`
   *   (the holon as a Markdown document a person reads: each value links to
   *   its fact in the holon, which it names as its source), `WORKBOOK` (the
   *   holon as an Excel file: a sheet per section, each line's breakdowns
   *   beneath it, every number the reported fact and no formulas), `TAVI`
   *   (the Project Tavi compiled model), or `XBRL_2_1`.
   * @param options.expiresIn Presigned URL lifetime, in seconds.
   */
  async getReportDownloadUrl(
    graphId: string,
    reportId: string,
    options: { format?: ReportDownloadFormat; expiresIn?: number } = {}
  ): Promise<ReportBundleDownloadResponse | null> {
    return this.gqlQuery(
      graphId,
      GetLedgerReportDownloadUrlDocument,
      {
        reportId,
        format: options.format ?? 'HOLON_JSONLD',
        expiresIn: options.expiresIn ?? 300,
      },
      'Get report download URL',
      (data) => {
        const node = data.reportDownloadUrl
        if (!node) return null
        return {
          downloadUrl: node.downloadUrl,
          expiresAt: node.expiresAt,
          contentType: node.contentType,
          format: node.format,
          generationCount: node.generationCount,
        }
      }
    )
  }

  /**
   * Share a published report to every member of a publish list. Each
   * target graph receives a snapshot copy of the report's facts.
   * Synchronous — per-recipient outcomes appear in the response's
   * `results` list.
   */
  async shareReport(
    graphId: string,
    reportId: string,
    publishListId: string
  ): Promise<ShareReportResponse> {
    const envelope = await this.callOperation('Share report', (o) =>
      shareReport({
        ...o,
        path: { graph_id: graphId },
        body: {
          report_id: reportId,
          publish_list_id: publishListId,
        } as Parameters<typeof shareReport>[0]['body'],
      })
    )
    return this.requireResult('Share report', envelope.result)
  }

  /**
   * Transition a Report's filing_status to 'filed' — locks the package.
   * Allowed from 'draft' or 'under_review'. Stamps filed_at + filed_by
   * from the auth context + server clock. Synchronous — resolves with
   * the updated report header.
   */
  async fileReport(graphId: string, reportId: string): Promise<ReportResponse> {
    const body: FileReportRequest = { report_id: reportId }
    const envelope = await this.callOperation('File report', (o) =>
      fileReport({ ...o, path: { graph_id: graphId }, body })
    )
    return this.requireResult('File report', envelope.result)
  }

  /**
   * Move a Report along the non-file legs of the filing lifecycle
   * (draft ↔ under_review, filed ↔ archived). Archiving takes a filed
   * report off the current list without deleting it; unarchiving returns
   * it to 'filed'. Use ``fileReport`` to file a draft so the audit fields
   * land cleanly. Synchronous — resolves with the updated report header.
   */
  async transitionFilingStatus(
    graphId: string,
    reportId: string,
    targetStatus: string
  ): Promise<ReportResponse> {
    const body: TransitionFilingStatusRequest = {
      report_id: reportId,
      target_status: targetStatus,
    }
    const envelope = await this.callOperation('Transition filing status', (o) =>
      transitionFilingStatus({ ...o, path: { graph_id: graphId }, body })
    )
    return this.requireResult('Transition filing status', envelope.result)
  }

  /** Check if a report was received via sharing (vs locally created). */
  isSharedReport(report: Report): boolean {
    return report.sourceGraphId !== null
  }

  /**
   * Withdraw a report previously shared to one recipient graph.
   *
   * The sender's half of the share controls: deletes the copy from that
   * recipient's schema and marks the share revoked. Scoped to a single
   * recipient, so withdrawing a distribution to a whole publish list is
   * one call per member.
   *
   * A recipient who already deleted the copy themselves is not an error —
   * the share is still marked revoked and `copyDeleted` comes back false.
   * The linked entity in the recipient's graph is left in place, so an
   * investor's declared holding survives the withdrawal.
   */
  async revokeReportShare(
    graphId: string,
    reportId: string,
    targetGraphId: string
  ): Promise<RevokeReportShareResponse> {
    const envelope = await this.callOperation('Revoke report share', (o) =>
      revokeReportShare({
        ...o,
        path: { graph_id: graphId },
        body: {
          report_id: reportId,
          target_graph_id: targetGraphId,
        } as Parameters<typeof revokeReportShare>[0]['body'],
      })
    )
    return this.requireResult('Revoke report share', envelope.result)
  }

  /**
   * Where this graph's reports have been shared — the sender's record behind
   * `shareReport` and `revokeReportShare`.
   *
   * `reportId` narrows to one report; omitted, the list is the graph's whole
   * distribution log. Revoked shares stay out unless `includeRevoked` is set:
   * a recipient shared to, revoked, and shared to again has one revoked row
   * and one live.
   */
  async listReportShares(
    graphId: string,
    options?: {
      reportId?: string
      includeRevoked?: boolean
      limit?: number
      offset?: number
    }
  ): Promise<ReportShare[]> {
    const list = await this.gqlQuery(
      graphId,
      ListLedgerReportSharesDocument,
      {
        reportId: options?.reportId ?? null,
        includeRevoked: options?.includeRevoked ?? false,
        limit: options?.limit ?? 100,
        offset: options?.offset ?? 0,
      },
      'List report shares',
      (data) => data.reportShares
    )
    return list?.reportShares ?? []
  }

  // ── Blocked source graphs ────────────────────────────────────────────
  //
  // Sharing is authorized capability-style — whoever holds this graph's id
  // can copy a published report into it — so these are the recipient's exit.

  /** List source graphs barred from sharing reports into this graph. */
  async listBlockedSourceGraphs(
    graphId: string,
    options?: { limit?: number; offset?: number }
  ): Promise<BlockedSourceGraph[]> {
    const list = await this.gqlQuery(
      graphId,
      ListLedgerBlockedSourceGraphsDocument,
      {
        limit: options?.limit ?? 100,
        offset: options?.offset ?? 0,
      },
      'List blocked source graphs',
      (data) => data.blockedSourceGraphs
    )
    return list?.blockedSourceGraphs ?? []
  }

  /**
   * Bar a graph from sharing reports into this one.
   *
   * Read the sender's id off the `sourceGraphId` provenance field of a
   * report that was shared to you. Blocking is idempotent: re-blocking
   * returns `alreadyBlocked: true` and preserves the original `blockedAt`.
   *
   * With `purge`, every report already shared in from that source is
   * deleted along with its fact sets and facts; reports this graph
   * authored are never touched. `reason` is a note for your own records
   * and is never disclosed to the sender.
   */
  async blockSourceGraph(
    graphId: string,
    sourceGraphId: string,
    options?: { reason?: string; purge?: boolean }
  ): Promise<BlockSourceGraphResult> {
    const envelope = await this.callOperation('Block source graph', (o) =>
      blockSourceGraph({
        ...o,
        path: { graph_id: graphId },
        body: {
          source_graph_id: sourceGraphId,
          ...(options?.reason !== undefined ? { reason: options.reason } : {}),
          purge: options?.purge ?? false,
        } as Parameters<typeof blockSourceGraph>[0]['body'],
      })
    )
    return this.requireResult('Block source graph', envelope.result)
  }

  /**
   * Lift a block, allowing that source to share in again.
   *
   * Reports removed by an earlier purge are not restored — unblocking
   * reopens the channel, it does not undo.
   */
  async unblockSourceGraph(
    graphId: string,
    sourceGraphId: string
  ): Promise<BlockedSourceGraphResponse> {
    const envelope = await this.callOperation('Unblock source graph', (o) =>
      unblockSourceGraph({
        ...o,
        path: { graph_id: graphId },
        body: {
          source_graph_id: sourceGraphId,
        } as Parameters<typeof unblockSourceGraph>[0]['body'],
      })
    )
    return this.requireResult('Unblock source graph', envelope.result)
  }

  // ── Publish Lists ────────────────────────────────────────────────────

  /** List publish lists with pagination. */
  async listPublishLists(
    graphId: string,
    options?: { limit?: number; offset?: number }
  ): Promise<PublishList[]> {
    const list = await this.gqlQuery(
      graphId,
      ListLedgerPublishListsDocument,
      {
        limit: options?.limit ?? 100,
        offset: options?.offset ?? 0,
      },
      'List publish lists',
      (data) => data.publishLists
    )
    return list?.publishLists ?? []
  }

  /** Create a new publish list. */
  async createPublishList(
    graphId: string,
    name: string,
    description?: string
  ): Promise<PublishListResponse> {
    const body: CreatePublishListRequest = {
      name,
      description: description ?? null,
    }
    const envelope = await this.callOperation('Create publish list', (o) =>
      createPublishList({ ...o, path: { graph_id: graphId }, body })
    )
    return this.requireResult('Create publish list', envelope.result)
  }

  /** Get a single publish list with its full member list. */
  async getPublishList(graphId: string, listId: string): Promise<PublishListDetail | null> {
    return this.gqlQuery(
      graphId,
      GetLedgerPublishListDocument,
      { listId },
      'Get publish list',
      (data) => data.publishList
    )
  }

  /** Update a publish list's name or description. */
  async updatePublishList(
    graphId: string,
    listId: string,
    updates: { name?: string; description?: string | null }
  ): Promise<PublishListResponse> {
    // The server applies only the fields present, so an omitted key must
    // stay off the wire; an explicit `description: null` still clears it.
    const body: UpdatePublishListOperation = { list_id: listId }
    if (updates.name !== undefined) body.name = updates.name
    if (updates.description !== undefined) body.description = updates.description
    const envelope = await this.callOperation('Update publish list', (o) =>
      updatePublishList({ ...o, path: { graph_id: graphId }, body })
    )
    return this.requireResult('Update publish list', envelope.result)
  }

  /** Delete a publish list. */
  async deletePublishList(graphId: string, listId: string): Promise<DeleteResult> {
    const envelope = await this.callOperation('Delete publish list', (o) =>
      deletePublishList({ ...o, path: { graph_id: graphId }, body: { list_id: listId } })
    )
    return (envelope.result ?? { deleted: true }) as DeleteResult
  }

  /** Add target graphs as members of a publish list. */
  async addPublishListMembers(
    graphId: string,
    listId: string,
    targetGraphIds: string[]
  ): Promise<PublishListMemberResponse[]> {
    const envelope = await this.callOperation('Add publish list members', (o) =>
      addPublishListMembers({
        ...o,
        path: { graph_id: graphId },
        body: {
          list_id: listId,
          target_graph_ids: targetGraphIds,
        } as AddPublishListMembersOperation,
      })
    )
    return this.requireResult('Add publish list members', envelope.result)
  }

  /** Remove a single member from a publish list. */
  async removePublishListMember(
    graphId: string,
    listId: string,
    memberId: string
  ): Promise<DeleteResult> {
    const envelope = await this.callOperation('Remove publish list member', (o) =>
      removePublishListMember({
        ...o,
        path: { graph_id: graphId },
        body: { list_id: listId, member_id: memberId },
      })
    )
    return (envelope.result ?? { deleted: true }) as DeleteResult
  }

  // ── Internal helpers ────────────────────────────────────────────────

  /**
   * Run an SDK-generated command call with this facade's per-call
   * transport options (`baseUrl`, credential, headers), throw a readable
   * error on non-2xx, and return the parsed envelope on success.
   *
   * Generic over the SDK call's response shape so typed ops (e.g.
   * `createEventBlock`, which returns
   * `OperationEnvelopeEventBlockEnvelope`) flow through with a typed
   * `envelope.result` instead of being widened to `unknown`. Untyped
   * ops continue to land as `OperationEnvelope` automatically.
   */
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
   * Unwrap the typed result from an OperationEnvelope. Throws when the
   * server returned an envelope with no `result` field — generally a
   * sign that a synchronous operation failed silently.
   */
  private requireResult<T>(label: string, result: T | null | undefined): T {
    if (result === null || result === undefined) {
      throw new Error(`${label}: operation envelope had no result`)
    }
    return result
  }
}

// ── Module-private conversion helpers ─────────────────────────────────

/** `YYYY-MM-DD` of a moment on the local calendar. */
function localDate(moment: Date): string {
  const month = String(moment.getMonth() + 1).padStart(2, '0')
  const day = String(moment.getDate()).padStart(2, '0')
  return `${moment.getFullYear()}-${month}-${day}`
}

function rawObligationDetailToCamel(raw: RawObligationDetail) {
  return {
    eventId: raw.event_id,
    scheduleId: raw.schedule_id ?? null,
    scheduleName: raw.schedule_name ?? null,
    period: raw.period,
  }
}

function rawFiscalCalendarToCamel(raw: RawFiscalCalendar): LedgerFiscalCalendar {
  return {
    graphId: raw.graph_id,
    entityId: raw.entity_id ?? null,
    fiscalYearStartMonth: raw.fiscal_year_start_month,
    closedThrough: raw.closed_through ?? null,
    closeTarget: raw.close_target ?? null,
    gapPeriods: raw.gap_periods ?? 0,
    catchUpSequence: raw.catch_up_sequence ?? [],
    closeableNow: raw.closeable_now ?? false,
    blockers: raw.blockers ?? [],
    pendingObligationCount: raw.pending_obligation_count ?? 0,
    pendingObligationSample: (raw.pending_obligation_sample ?? []).map(rawObligationDetailToCamel),
    earliestPendingPeriod: raw.earliest_pending_period ?? null,
    strandedObligationCount: raw.stranded_obligation_count ?? 0,
    strandedObligationSample: (raw.stranded_obligation_sample ?? []).map(
      rawObligationDetailToCamel
    ),
    syncStaleDays: raw.sync_stale_days ?? null,
    reconcilingItemCount: raw.reconciling_item_count ?? 0,
    reconcilingItemSample: raw.reconciling_item_sample ?? [],
    unpostedSourceEventCount: raw.unposted_source_event_count ?? 0,
    unpostedSourceEventSample: raw.unposted_source_event_sample ?? [],
    unreconciledAccountCount: raw.unreconciled_account_count ?? 0,
    unreconciledAccountSample: raw.unreconciled_account_sample ?? [],
    scheduleMismatchCount: raw.schedule_mismatch_count ?? 0,
    scheduleMismatchSample: raw.schedule_mismatch_sample ?? [],
    unmappedAccountCount: raw.unmapped_account_count ?? 0,
    unmappedAccountSample: raw.unmapped_account_sample ?? [],
    heldBankLineCount: raw.held_bank_line_count ?? 0,
    heldBankLineSample: raw.held_bank_line_sample ?? [],
    settlementOffAccountCount: raw.settlement_off_account_count ?? 0,
    settlementOffAccountSample: raw.settlement_off_account_sample ?? [],
    groupOpenEntities: raw.group_open_entities ?? [],
    groupPendingAdjustments: raw.group_pending_adjustments ?? [],
    groupUnexplained: raw.group_unexplained ?? [],
    groupNotFooting: raw.group_not_footing ?? [],
    lastCloseAt: raw.last_close_at ?? null,
    initializedAt: raw.initialized_at ?? null,
    lastSyncAt: raw.last_sync_at ?? null,
    periods: (raw.periods ?? []).map((p) => ({
      name: p.name,
      startDate: p.start_date,
      endDate: p.end_date,
      status: p.status,
      closedAt: p.closed_at ?? null,
    })),
  }
}

function reconciliationComponentToCamel(
  raw: ReconciliationComponent
): LedgerReconciliationComponent {
  return {
    name: raw.name,
    amount: raw.amount,
    kind: raw.kind ?? null,
    postingDate: raw.posting_date ?? null,
    entryId: raw.entry_id ?? null,
    structureId: raw.structure_id ?? null,
    eventId: raw.event_id ?? null,
    documentId: raw.document_id ?? null,
    note: raw.note ?? null,
  }
}

function reconciliationRollForwardToCamel(
  raw: ReconciliationRollForward | null | undefined
): LedgerReconciliationRollForward | null {
  if (!raw) return null
  return {
    statementAsOf: raw.statement_as_of,
    through: raw.through,
    bankLines: raw.bank_lines,
    bankActivity: raw.bank_activity,
    bankBalance: raw.bank_balance,
    ledgerBalance: raw.ledger_balance,
    outstanding: raw.outstanding,
    feedBalance: raw.feed_balance ?? null,
    feedBalanceReadOn: raw.feed_balance_read_on ?? null,
  }
}

function reconciliationRowToCamel(raw: ReconciliationRow): LedgerReconciliationRow {
  return {
    elementId: raw.element_id ?? null,
    accountCode: raw.account_code ?? null,
    accountName: raw.account_name,
    sourceAccountId: raw.source_account_id ?? null,
    statement: raw.statement ?? null,
    ledgerBalance: raw.ledger_balance,
    independentBalance: raw.independent_balance,
    difference: raw.difference,
    status: raw.status,
    asOf: raw.as_of ?? null,
    components: (raw.components ?? []).map(reconciliationComponentToCamel),
    rollForward: reconciliationRollForwardToCamel(raw.roll_forward),
  }
}

/**
 * Map the REST `ReconciliationSummary` (snake_case) onto the GraphQL shape
 * `listReconciliations` returns, so a read and a write give the same object.
 */
function reconciliationSummaryToCamel(raw: ReconciliationSummary): LedgerReconciliation {
  return {
    structureId: raw.structure_id,
    name: raw.name,
    scope: raw.scope,
    method: raw.method,
    elementId: raw.element_id ?? null,
    requiredForClose: raw.required_for_close,
    materiality: raw.materiality,
    statementCycle: raw.statement_cycle ?? null,
    period: raw.period,
    asOf: raw.as_of,
    status: raw.status,
    unreconciledDifference: raw.unreconciled_difference ?? null,
    accountsCompared: raw.accounts_compared ?? null,
    accountsDifferent: raw.accounts_different ?? null,
    ledgerBalance: raw.ledger_balance ?? null,
    independentBalance: raw.independent_balance ?? null,
    balanceAsOf: raw.balance_as_of ?? null,
    components: (raw.components ?? []).map(reconciliationComponentToCamel),
    rollForward: reconciliationRollForwardToCamel(raw.roll_forward),
    source: raw.source ?? null,
    comparedAt: raw.compared_at ?? null,
    factSetId: raw.fact_set_id ?? null,
    comparedBy: raw.compared_by ?? null,
    comparedVia: raw.compared_via ?? null,
    reviewRequired: raw.review_required,
    separateReviewer: raw.separate_reviewer,
    reviewedBy: raw.reviewed_by ?? null,
    reviewedAt: raw.reviewed_at ?? null,
    selfReviewed: raw.self_reviewed ?? null,
    differences: (raw.differences ?? []).map(reconciliationRowToCamel),
  }
}

function reconciliationListToCamel(raw: ReconciliationListResponse): LedgerReconciliationList {
  return {
    period: raw.period,
    asOf: raw.as_of,
    notes: raw.notes ?? [],
    reconciliations: (raw.reconciliations ?? []).map(reconciliationSummaryToCamel),
  }
}

function reconciliationPreviewToCamel(
  raw: ReconciliationPreviewResponse
): LedgerReconciliationPreview {
  return {
    period: raw.period,
    asOf: raw.as_of,
    fiscalYearStart: raw.fiscal_year_start,
    method: raw.method,
    source: raw.source,
    reportBasis: raw.report_basis ?? null,
    lastSyncAt: raw.last_sync_at ?? null,
    accountsCompared: raw.accounts_compared,
    accountsTied: raw.accounts_tied,
    accountsDifferent: raw.accounts_different,
    totalDifference: raw.total_difference,
    rows: (raw.rows ?? []).map(reconciliationRowToCamel),
    notes: raw.notes ?? [],
  }
}

/**
 * Map the REST `LedgerEntityResponse` (snake_case) onto the GraphQL
 * `LedgerEntity` (camelCase) that `getEntity` returns, so callers can treat the
 * result of a read and a write interchangeably.
 */
function entityResponseToCamel(raw: LedgerEntityResponse): LedgerEntity {
  return {
    id: raw.id,
    name: raw.name,
    legalName: raw.legal_name ?? null,
    uri: raw.uri ?? null,
    cik: raw.cik ?? null,
    ticker: raw.ticker ?? null,
    exchange: raw.exchange ?? null,
    sic: raw.sic ?? null,
    sicDescription: raw.sic_description ?? null,
    category: raw.category ?? null,
    stateOfIncorporation: raw.state_of_incorporation ?? null,
    fiscalYearEnd: raw.fiscal_year_end ?? null,
    taxId: raw.tax_id ?? null,
    lei: raw.lei ?? null,
    industry: raw.industry ?? null,
    entityType: raw.entity_type ?? null,
    reportingStyleId: raw.reporting_style_id ?? null,
    phone: raw.phone ?? null,
    website: raw.website ?? null,
    // The server always sends these three; the fallbacks are its own defaults.
    status: raw.status ?? 'active',
    isParent: raw.is_parent ?? true,
    parentEntityId: raw.parent_entity_id ?? null,
    ownershipPct: raw.ownership_pct ?? null,
    source: raw.source ?? 'native',
    sourceId: raw.source_id ?? null,
    sourceGraphId: raw.source_graph_id ?? null,
    connectionId: raw.connection_id ?? null,
    addressLine1: raw.address_line1 ?? null,
    addressCity: raw.address_city ?? null,
    addressState: raw.address_state ?? null,
    addressPostalCode: raw.address_postal_code ?? null,
    addressCountry: raw.address_country ?? null,
    consolidationMethod: raw.consolidation_method ?? 'none',
    entityRole: raw.entity_role ?? 'operating',
    joinedOn: raw.joined_on ?? null,
    leftOn: raw.left_on ?? null,
    isFormer: raw.is_former ?? false,
    createdAt: raw.created_at ?? null,
    updatedAt: raw.updated_at ?? null,
  }
}
