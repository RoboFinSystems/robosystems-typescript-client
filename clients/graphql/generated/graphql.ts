import type { TypedDocumentNode as DocumentNode } from '@graphql-typed-document-node/core'
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] }
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> =
  T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never }
export type ReportDownloadFormat =
  'DATABOOK' | 'HOLON_JSONLD' | 'HOLON_JSONLD_LINEAGE' | 'TAVI' | 'WORKBOOK' | 'XBRL_2_1'

export type ReportLifecycle = 'ALL' | 'ARCHIVED' | 'CURRENT'

export type GetInvestorAdjustedReportQueryVariables = Exact<{
  reportId: string
  periodEnd: string | null | undefined
}>

export type GetInvestorAdjustedReportQuery = {
  adjustedReport: {
    reportId: string
    entityId: string
    periodEnd: string
    scenarioId: string | null
    adjustmentId: string | null
    notApplied: Array<string>
    adjustments: Array<{
      id: string
      element: string
      amount: number
      reason: string | null
      category: string | null
      periodStart: string | null
      createdBy: string | null
      createdAt: string | null
      suggestedBy: string | null
      supersedes: string | null
      supersededBy: string | null
      withdrawnAt: string | null
      withdrawnBy: string | null
      acceptedBy: string | null
      acceptedAt: string | null
    }>
    lines: Array<{
      element: string
      name: string | null
      kind: string
      reported: number
      adjustment: number
      adjusted: number
      factId: string | null
      reportedFactId: string
      adjustmentIds: Array<string>
      weights: Array<number>
    }>
    metrics: Array<{
      element: string | null
      name: string | null
      reported: number | null
      adjusted: number
      factId: string
      reportedFactId: string | null
      formula: string | null
      sourceFactIds: Array<string>
    }>
  } | null
}

export type GetInvestorCheckDispositionsQueryVariables = Exact<{
  reportId: string
}>

export type GetInvestorCheckDispositionsQuery = {
  checkDispositions: {
    reportId: string
    entityId: string
    dispositionId: string | null
    failing: number
    disposed: number
    accepted: number
    checks: Array<{
      total: string | null
      calcGroup: string
      section: string | null
      message: string | null
      tolerance: number | null
      differences: unknown
      holds: boolean | null
      disposition: {
        id: string
        total: string | null
        calcGroup: string
        section: string | null
        differences: unknown
        category: string | null
        reason: string | null
        createdBy: string | null
        createdAt: string | null
        suggestedBy: string | null
        supersedes: string | null
        supersededBy: string | null
        withdrawnAt: string | null
        withdrawnBy: string | null
        acceptedBy: string | null
        acceptedAt: string | null
      } | null
    }>
    dispositions: Array<{
      id: string
      total: string | null
      calcGroup: string
      section: string | null
      differences: unknown
      category: string | null
      reason: string | null
      createdBy: string | null
      createdAt: string | null
      suggestedBy: string | null
      supersedes: string | null
      supersededBy: string | null
      withdrawnAt: string | null
      withdrawnBy: string | null
      acceptedBy: string | null
      acceptedAt: string | null
    }>
  } | null
}

export type ListInvestorFrameworksQueryVariables = Exact<{ [key: string]: never }>

export type ListInvestorFrameworksQuery = {
  frameworks: {
    frameworks: Array<{
      id: string
      name: string
      version: string | null
      lineCount: number
      totalCount: number
      mappingCount: number
      statements: Array<{ id: string; name: string; blockType: string; elementCount: number }>
      metricBlocks: Array<{ id: string; name: string; blockType: string; elementCount: number }>
    }>
  } | null
}

export type GetInvestorHoldingsQueryVariables = Exact<{
  portfolioId: string
}>

export type GetInvestorHoldingsQuery = {
  holdings: {
    totalEntities: number
    totalPositions: number
    holdings: Array<{
      entityId: string
      entityName: string
      sourceGraphId: string | null
      totalCostBasisDollars: number
      totalCurrentValueDollars: number | null
      positionCount: number
      markedPositionCount: number
      currentValueIsPartial: boolean
      securities: Array<{
        securityId: string
        securityName: string
        securityType: string
        quantity: number
        quantityType: string
        costBasisDollars: number
        currentValueDollars: number | null
      }>
    }>
  } | null
}

export type GetInvestorPortfolioBlockQueryVariables = Exact<{
  portfolioId: string
}>

export type GetInvestorPortfolioBlockQuery = {
  portfolioBlock: {
    id: string
    name: string
    description: string | null
    strategy: string | null
    inceptionDate: string | null
    baseCurrency: string
    totalCostBasisDollars: number
    totalCurrentValueDollars: number | null
    activePositionCount: number
    markedPositionCount: number
    currentValueIsPartial: boolean
    createdAt: string
    updatedAt: string
    owner: { id: string; name: string; sourceGraphId: string | null } | null
    positions: Array<{
      id: string
      quantity: number
      quantityType: string
      costBasisDollars: number
      currentValueDollars: number | null
      valuationDate: string | null
      valuationSource: string | null
      acquisitionDate: string | null
      status: string
      notes: string | null
      security: {
        id: string
        name: string
        securityType: string
        securitySubtype: string | null
        isActive: boolean
        sourceGraphId: string | null
        issuer: { id: string; name: string; sourceGraphId: string | null } | null
      }
    }>
  } | null
}

export type ListInvestorPortfoliosQueryVariables = Exact<{
  limit?: number
  offset?: number
}>

export type ListInvestorPortfoliosQuery = {
  portfolios: {
    portfolios: Array<{
      id: string
      name: string
      description: string | null
      strategy: string | null
      inceptionDate: string | null
      baseCurrency: string
      createdAt: string
      updatedAt: string
    }>
    pagination: { total: number; limit: number; offset: number; hasMore: boolean }
  } | null
}

export type GetInvestorPositionQueryVariables = Exact<{
  positionId: string
}>

export type GetInvestorPositionQuery = {
  position: {
    id: string
    portfolioId: string
    securityId: string
    securityName: string | null
    entityName: string | null
    quantity: number
    quantityType: string
    costBasis: number
    costBasisDollars: number
    currency: string
    currentValue: number | null
    currentValueDollars: number | null
    valuationDate: string | null
    valuationSource: string | null
    acquisitionDate: string | null
    dispositionDate: string | null
    status: string
    notes: string | null
    createdAt: string
    updatedAt: string
  } | null
}

export type ListInvestorPositionsQueryVariables = Exact<{
  portfolioId: string | null | undefined
  securityId: string | null | undefined
  status: string | null | undefined
  limit?: number
  offset?: number
}>

export type ListInvestorPositionsQuery = {
  positions: {
    positions: Array<{
      id: string
      portfolioId: string
      securityId: string
      securityName: string | null
      entityName: string | null
      quantity: number
      quantityType: string
      costBasis: number
      costBasisDollars: number
      currency: string
      currentValue: number | null
      currentValueDollars: number | null
      valuationDate: string | null
      valuationSource: string | null
      acquisitionDate: string | null
      dispositionDate: string | null
      status: string
      notes: string | null
      createdAt: string
      updatedAt: string
    }>
    pagination: { total: number; limit: number; offset: number; hasMore: boolean }
  } | null
}

export type GetInvestorReportMappingQueryVariables = Exact<{
  mappingId: string
  reportId: string | null | undefined
  faceSections: Array<string> | string | null | undefined
}>

export type GetInvestorReportMappingQuery = {
  reportMapping: {
    mappingId: string
    entityId: string
    targetTaxonomyId: string
    version: number
    status: string
    suggestedBy: string | null
    reviewedBy: string | null
    reviewedAt: string | null
    reviewNote: string | null
    periods: Array<string>
    problems: Array<string>
    rules: Array<{
      target: string
      name: string | null
      kind: string
      values: unknown
      absent: string | null
      note: string | null
      terms: Array<{ element: string; name: string | null; weight: number; values: unknown }>
      remainder: { reported: string; of: string } | null
      computedFrom: Array<{ element: string; weight: number }> | null
    }>
    ties: Array<{ target: string; reported: Array<{ element: string; weight: number }> }>
    byPeriod: Array<{
      periodEnd: string
      checks: Array<{
        check: string
        ok: boolean
        detail: string
        exact: boolean | null
        difference: number | null
      }>
      left: Array<{ element: string; name: string | null; value: number; isTotal: boolean }>
    }>
  } | null
}

export type ListInvestorReportMappingsQueryVariables = Exact<{
  entityId: string | null | undefined
  taxonomyId: string | null | undefined
}>

export type ListInvestorReportMappingsQuery = {
  reportMappings: {
    mappings: Array<{
      mappingId: string
      entityId: string
      entityName: string | null
      targetTaxonomyId: string
      version: number
      status: string
      reviewedBy: string | null
      reviewedAt: string | null
      ruleCount: number
      standardizedReports: Array<{
        reportId: string
        sourceReportId: string | null
        periodEnd: string | null
        mappingVersion: number | null
      }>
    }>
  } | null
}

export type ListInvestorSecuritiesQueryVariables = Exact<{
  entityId: string | null | undefined
  securityType: string | null | undefined
  isActive: boolean | null | undefined
  limit?: number
  offset?: number
}>

export type ListInvestorSecuritiesQuery = {
  securities: {
    securities: Array<{
      id: string
      entityId: string | null
      entityName: string | null
      sourceGraphId: string | null
      name: string
      securityType: string
      securitySubtype: string | null
      terms: unknown
      isActive: boolean
      authorizedShares: number | null
      outstandingShares: number | null
      createdAt: string
      updatedAt: string
    }>
    pagination: { total: number; limit: number; offset: number; hasMore: boolean }
  } | null
}

export type GetInvestorSecurityQueryVariables = Exact<{
  securityId: string
}>

export type GetInvestorSecurityQuery = {
  security: {
    id: string
    entityId: string | null
    entityName: string | null
    sourceGraphId: string | null
    name: string
    securityType: string
    securitySubtype: string | null
    terms: unknown
    isActive: boolean
    authorizedShares: number | null
    outstandingShares: number | null
    createdAt: string
    updatedAt: string
  } | null
}

export type GetInvestorStandardizationQueryVariables = Exact<{
  reportId: string
}>

export type GetInvestorStandardizationQuery = {
  standardization: {
    reportId: string
    entityId: string | null
    periodEnd: string | null
    sourceReportId: string | null
    sourceMissing: boolean
    mappingId: string | null
    mappingVersion: number | null
    mappingStatus: string | null
    targetTaxonomyId: string | null
    targetVersion: string | null
    coverage: unknown
    problems: Array<string>
    warnings: Array<string>
    checks: Array<{
      check: string
      ok: boolean
      detail: string
      exact: boolean | null
      difference: number | null
    }>
    left: Array<{ element: string; name: string | null; value: number; isTotal: boolean }>
    earlierPeriods: Array<{
      periodStart: string | null
      periodEnd: string
      problems: Array<string>
      warnings: Array<string>
      checks: Array<{
        check: string
        ok: boolean
        detail: string
        exact: boolean | null
        difference: number | null
      }>
    }>
  } | null
}

export type GetLedgerAccountRegisterQueryVariables = Exact<{
  accountId: string
  startDate: string | null | undefined
  endDate: string | null | undefined
  entityId: string | null | undefined
  dimensionType: string | null | undefined
  dimensionMemberId: string | null | undefined
  flowElementId: string | null | undefined
  includeDrafts?: boolean
  after: string | null | undefined
  limit: number | null | undefined
}>

export type GetLedgerAccountRegisterQuery = {
  accountRegister: {
    entityId: string | null
    startDate: string | null
    endDate: string | null
    openingFrom: string | null
    openingBalance: number
    totalDebits: number
    totalCredits: number
    closingBalance: number
    lineCount: number
    pageOpeningBalance: number
    nextCursor: string | null
    sliced: boolean
    draftsTruncated: boolean
    account: {
      id: string
      code: string | null
      name: string
      balanceType: string
      trait: string | null
      temporary: boolean
    }
    lines: Array<{
      lineId: string
      entryId: string
      entryNumber: string | null
      postingDate: string
      entryType: string
      provenance: string | null
      status: string
      memo: string | null
      description: string | null
      debit: number
      credit: number
      balance: number | null
      triggeredByEventId: string | null
      triggeredByEventType: string | null
      reversalOf: string | null
      reversedBy: string | null
      agentId: string | null
      agentName: string | null
      flowElementId: string | null
      dimensions: Array<{ id: string; dimensionType: string; name: string }>
    }>
    drafts: Array<{
      lineId: string
      entryId: string
      entryNumber: string | null
      postingDate: string
      entryType: string
      provenance: string | null
      status: string
      memo: string | null
      description: string | null
      debit: number
      credit: number
      balance: number | null
      triggeredByEventId: string | null
      triggeredByEventType: string | null
      reversalOf: string | null
      reversedBy: string | null
      agentId: string | null
      agentName: string | null
      flowElementId: string | null
      dimensions: Array<{ id: string; dimensionType: string; name: string }>
    }>
  } | null
}

export type RegisterLineFieldsFragment = {
  lineId: string
  entryId: string
  entryNumber: string | null
  postingDate: string
  entryType: string
  provenance: string | null
  status: string
  memo: string | null
  description: string | null
  debit: number
  credit: number
  balance: number | null
  triggeredByEventId: string | null
  triggeredByEventType: string | null
  reversalOf: string | null
  reversedBy: string | null
  agentId: string | null
  agentName: string | null
  flowElementId: string | null
  dimensions: Array<{ id: string; dimensionType: string; name: string }>
}

export type GetLedgerAccountRollupsQueryVariables = Exact<{
  mappingId: string | null | undefined
  startDate: string | null | undefined
  endDate: string | null | undefined
  entityId: string | null | undefined
}>

export type GetLedgerAccountRollupsQuery = {
  accountRollups: {
    mappingId: string
    mappingName: string
    totalMapped: number
    totalUnmapped: number
    groups: Array<{
      reportingElementId: string
      reportingName: string
      reportingQname: string
      trait: string
      balanceType: string
      total: number
      accounts: Array<{
        elementId: string
        accountName: string
        accountCode: string | null
        totalDebits: number
        totalCredits: number
        netBalance: number
      }>
    }>
  } | null
}

export type GetLedgerAccountTreeQueryVariables = Exact<{
  entityId: string | null | undefined
}>

export type GetLedgerAccountTreeQuery = {
  accountTree: {
    totalAccounts: number
    roots: Array<{
      id: string
      code: string | null
      name: string
      trait: string | null
      accountType: string | null
      balanceType: string
      depth: number
      isActive: boolean
      children: Array<{
        id: string
        code: string | null
        name: string
        trait: string | null
        accountType: string | null
        balanceType: string
        depth: number
        isActive: boolean
        children: Array<{
          id: string
          code: string | null
          name: string
          trait: string | null
          accountType: string | null
          balanceType: string
          depth: number
          isActive: boolean
          children: Array<{
            id: string
            code: string | null
            name: string
            trait: string | null
            accountType: string | null
            balanceType: string
            depth: number
            isActive: boolean
          }>
        }>
      }>
    }>
  } | null
}

export type ListLedgerAccountsQueryVariables = Exact<{
  classification: string | null | undefined
  isActive: boolean | null | undefined
  limit?: number
  offset?: number
  entityId: string | null | undefined
}>

export type ListLedgerAccountsQuery = {
  accounts: {
    accounts: Array<{
      id: string
      code: string | null
      name: string
      description: string | null
      subClassification: string | null
      balanceType: string
      parentId: string | null
      depth: number
      currency: string
      isActive: boolean
      isPlaceholder: boolean
      accountType: string | null
      externalId: string | null
      externalSource: string | null
    }>
    pagination: { total: number; limit: number; offset: number; hasMore: boolean }
  } | null
}

export type OpenItemFieldsFragment = {
  eventId: string
  entityId: string
  agentId: string | null
  occurredOn: string
  documentNumber: string | null
  description: string | null
  originalCents: number
  settledCents: number
  openCents: number
  currency: string
  dueDate: string
  dueDateBasis: string
  daysPastDue: number
  bucket: string
}

export type AgedBalancesFieldsFragment = {
  kind: string
  asOf: string
  scope: string
  entityId: string | null
  memberEntityIds: Array<string>
  defaultedDueDateCount: number
  buckets: {
    currentCents: number
    oneToThirtyCents: number
    thirtyOneToSixtyCents: number
    sixtyOneToNinetyCents: number
    overNinetyCents: number
    unappliedCreditCents: number
    totalCents: number
  }
  agents: Array<{
    agentId: string | null
    agentName: string | null
    openItemCount: number
    oldestDueDate: string | null
    buckets: {
      currentCents: number
      oneToThirtyCents: number
      thirtyOneToSixtyCents: number
      sixtyOneToNinetyCents: number
      overNinetyCents: number
      unappliedCreditCents: number
      totalCents: number
    }
  }>
  intercompany: Array<{
    eventId: string
    entityId: string
    agentId: string | null
    occurredOn: string
    documentNumber: string | null
    description: string | null
    originalCents: number
    settledCents: number
    openCents: number
    currency: string
    dueDate: string
    dueDateBasis: string
    daysPastDue: number
    bucket: string
  }>
  pairs: Array<{
    creditorEntityId: string
    debtorEntityId: string
    receivableCents: number
    payableCents: number
    differenceCents: number
  }>
  tieOuts: Array<{
    entityId: string
    controlBalanceCents: number | null
    openItemsCents: number
    pendingCloseCents: number
    differenceCents: number | null
    accounts: Array<{ elementId: string; code: string | null; name: string }>
  }>
}

export type AgingBucketsFieldsFragment = {
  currentCents: number
  oneToThirtyCents: number
  thirtyOneToSixtyCents: number
  sixtyOneToNinetyCents: number
  overNinetyCents: number
  unappliedCreditCents: number
  totalCents: number
}

export type AgedReceivablesQueryVariables = Exact<{
  asOf: string | null | undefined
  entityId: string | null | undefined
  scope?: string
}>

export type AgedReceivablesQuery = {
  agedReceivables: {
    kind: string
    asOf: string
    scope: string
    entityId: string | null
    memberEntityIds: Array<string>
    defaultedDueDateCount: number
    buckets: {
      currentCents: number
      oneToThirtyCents: number
      thirtyOneToSixtyCents: number
      sixtyOneToNinetyCents: number
      overNinetyCents: number
      unappliedCreditCents: number
      totalCents: number
    }
    agents: Array<{
      agentId: string | null
      agentName: string | null
      openItemCount: number
      oldestDueDate: string | null
      buckets: {
        currentCents: number
        oneToThirtyCents: number
        thirtyOneToSixtyCents: number
        sixtyOneToNinetyCents: number
        overNinetyCents: number
        unappliedCreditCents: number
        totalCents: number
      }
    }>
    intercompany: Array<{
      eventId: string
      entityId: string
      agentId: string | null
      occurredOn: string
      documentNumber: string | null
      description: string | null
      originalCents: number
      settledCents: number
      openCents: number
      currency: string
      dueDate: string
      dueDateBasis: string
      daysPastDue: number
      bucket: string
    }>
    pairs: Array<{
      creditorEntityId: string
      debtorEntityId: string
      receivableCents: number
      payableCents: number
      differenceCents: number
    }>
    tieOuts: Array<{
      entityId: string
      controlBalanceCents: number | null
      openItemsCents: number
      pendingCloseCents: number
      differenceCents: number | null
      accounts: Array<{ elementId: string; code: string | null; name: string }>
    }>
  }
}

export type AgedPayablesQueryVariables = Exact<{
  asOf: string | null | undefined
  entityId: string | null | undefined
  scope?: string
}>

export type AgedPayablesQuery = {
  agedPayables: {
    kind: string
    asOf: string
    scope: string
    entityId: string | null
    memberEntityIds: Array<string>
    defaultedDueDateCount: number
    buckets: {
      currentCents: number
      oneToThirtyCents: number
      thirtyOneToSixtyCents: number
      sixtyOneToNinetyCents: number
      overNinetyCents: number
      unappliedCreditCents: number
      totalCents: number
    }
    agents: Array<{
      agentId: string | null
      agentName: string | null
      openItemCount: number
      oldestDueDate: string | null
      buckets: {
        currentCents: number
        oneToThirtyCents: number
        thirtyOneToSixtyCents: number
        sixtyOneToNinetyCents: number
        overNinetyCents: number
        unappliedCreditCents: number
        totalCents: number
      }
    }>
    intercompany: Array<{
      eventId: string
      entityId: string
      agentId: string | null
      occurredOn: string
      documentNumber: string | null
      description: string | null
      originalCents: number
      settledCents: number
      openCents: number
      currency: string
      dueDate: string
      dueDateBasis: string
      daysPastDue: number
      bucket: string
    }>
    pairs: Array<{
      creditorEntityId: string
      debtorEntityId: string
      receivableCents: number
      payableCents: number
      differenceCents: number
    }>
    tieOuts: Array<{
      entityId: string
      controlBalanceCents: number | null
      openItemsCents: number
      pendingCloseCents: number
      differenceCents: number | null
      accounts: Array<{ elementId: string; code: string | null; name: string }>
    }>
  }
}

export type OpenItemsForAgentQueryVariables = Exact<{
  agentId: string
  kind: string
  asOf: string | null | undefined
  entityId: string | null | undefined
}>

export type OpenItemsForAgentQuery = {
  openItemsForAgent: Array<{
    eventId: string
    entityId: string
    agentId: string | null
    occurredOn: string
    documentNumber: string | null
    description: string | null
    originalCents: number
    settledCents: number
    openCents: number
    currency: string
    dueDate: string
    dueDateBasis: string
    daysPastDue: number
    bucket: string
  }>
}

export type DischargeCandidatesQueryVariables = Exact<{
  eventId: string
}>

export type DischargeCandidatesQuery = {
  dischargeCandidates: {
    eventId: string
    kind: string | null
    amountCents: number
    classifiedToControl: boolean
    candidates: Array<{
      eventId: string
      entityId: string
      agentId: string | null
      occurredOn: string
      documentNumber: string | null
      description: string | null
      originalCents: number
      settledCents: number
      openCents: number
      currency: string
      dueDate: string
      dueDateBasis: string
      daysPastDue: number
      bucket: string
      accounts: Array<{ elementId: string; code: string | null; name: string }>
    }>
  } | null
}

export type GetLedgerAgentQueryVariables = Exact<{
  id: string
}>

export type GetLedgerAgentQuery = {
  agent: {
    id: string
    agentType: string
    name: string
    legalName: string | null
    taxId: string | null
    registrationNumber: string | null
    duns: string | null
    lei: string | null
    email: string | null
    phone: string | null
    address: unknown
    source: string
    externalId: string | null
    isActive: boolean
    is1099Recipient: boolean
    createdAt: string | null
    updatedAt: string | null
    createdBy: string | null
    classification: {
      entityId: string
      elementId: string
      accountName: string | null
      mode: string
      confirmations: number
      overrides: number
      setBy: string | null
      setAt: string | null
      learnedFrom: string | null
    } | null
    classifications: Array<{
      entityId: string
      elementId: string
      accountName: string | null
      mode: string
      confirmations: number
      overrides: number
      setBy: string | null
      setAt: string | null
      learnedFrom: string | null
    }>
  } | null
}

export type ListLedgerAgentsQueryVariables = Exact<{
  agentType: string | null | undefined
  source: string | null | undefined
  isActive?: boolean | null | undefined
  limit?: number
  offset?: number
}>

export type ListLedgerAgentsQuery = {
  agents: Array<{
    id: string
    agentType: string
    name: string
    legalName: string | null
    taxId: string | null
    registrationNumber: string | null
    duns: string | null
    lei: string | null
    email: string | null
    phone: string | null
    address: unknown
    source: string
    externalId: string | null
    isActive: boolean
    is1099Recipient: boolean
    createdAt: string | null
    updatedAt: string | null
    createdBy: string | null
    classification: {
      entityId: string
      elementId: string
      accountName: string | null
      mode: string
      confirmations: number
      overrides: number
      setBy: string | null
      setAt: string | null
      learnedFrom: string | null
    } | null
    classifications: Array<{
      entityId: string
      elementId: string
      accountName: string | null
      mode: string
      confirmations: number
      overrides: number
      setBy: string | null
      setAt: string | null
      learnedFrom: string | null
    }>
  }>
}

export type AllocationOverrideFieldsFragment = {
  period: string
  amount: number | null
  percentage: number | null
  basis: string | null
  setBy: string | null
}

export type GetLedgerAllocationShareQueryVariables = Exact<{
  entityId: string
  period: string
}>

export type GetLedgerAllocationShareQuery = {
  allocationShare: {
    entityId: string
    entityName: string
    period: string
    consolidationMethod: string
    ownershipPct: number | null
    outsidePct: number
    monthResult: number
    proRataAmount: number
    effectiveAmount: number
    closed: boolean
    override: {
      period: string
      amount: number | null
      percentage: number | null
      basis: string | null
      setBy: string | null
    } | null
  } | null
}

export type ListLedgerAllocationOverridesQueryVariables = Exact<{
  entityId: string
}>

export type ListLedgerAllocationOverridesQuery = {
  allocationOverrides: {
    entityId: string
    overrides: Array<{
      period: string
      amount: number | null
      percentage: number | null
      basis: string | null
      setBy: string | null
    }>
  } | null
}

export type ListLedgerBankAccountsQueryVariables = Exact<{
  entityId: string | null | undefined
}>

export type ListLedgerBankAccountsQuery = {
  bankAccounts: {
    total: number
    accounts: Array<{
      id: string
      code: string | null
      name: string
      kind: string
      balanceType: string
      isActive: boolean
      entityId: string | null
      entityName: string | null
      source: string | null
      connectionId: string | null
      institution: string | null
      feedAccountId: string | null
      feedAccountName: string | null
      feedAccountKind: string | null
      connectionStatus: string | null
      lastSyncAt: string | null
      lastSyncStatus: string | null
    }>
  } | null
}

export type ListLedgerBlockedSourceGraphsQueryVariables = Exact<{
  limit?: number
  offset?: number
}>

export type ListLedgerBlockedSourceGraphsQuery = {
  blockedSourceGraphs: {
    blockedSourceGraphs: Array<{
      id: string
      sourceGraphId: string
      sourceGraphName: string | null
      blockedBy: string
      blockedAt: string
      reason: string | null
    }>
    pagination: { total: number; limit: number; offset: number; hasMore: boolean }
  } | null
}

export type ListChartTemplatesQueryVariables = Exact<{ [key: string]: never }>

export type ListChartTemplatesQuery = {
  chartTemplates: Array<{
    key: string
    displayName: string
    description: string
    accountCount: number
  }>
}

export type ClassificationStatsQueryVariables = Exact<{
  period: string
  entityId: string | null | undefined
}>

export type ClassificationStatsQuery = {
  classificationStats: {
    period: string
    entityId: string | null
    lines: number
    accepted: number
    overridden: number
    unsuggested: number
    split: number
    unstamped: number
    humanChoiceShare: number | null
    openLines: number
    bySource: Array<{
      source: string
      lines: number
      accepted: number
      overridden: number
      unsuggested: number
      split: number
    }>
  } | null
}

export type GetLedgerClosingBookStructuresQueryVariables = Exact<{
  entityId: string | null | undefined
}>

export type GetLedgerClosingBookStructuresQuery = {
  closingBookStructures: {
    hasData: boolean
    categories: Array<{
      label: string
      items: Array<{
        id: string
        name: string
        itemType: string
        blockType: string | null
        reportId: string | null
        status: string | null
      }>
    }>
  } | null
}

export type ListLedgerDimensionsQueryVariables = Exact<{
  dimensionType: string | null | undefined
  includeInactive?: boolean
}>

export type ListLedgerDimensionsQuery = {
  dimensions: {
    types: Array<string>
    dimensions: Array<{
      id: string
      dimensionType: string
      name: string
      value: string
      source: string
      isActive: boolean
      lineCount: number
      createdAt: string | null
    }>
  } | null
}

export type ListLedgerElementsQueryVariables = Exact<{
  taxonomyId: string | null | undefined
  source: string | null | undefined
  classification: string | null | undefined
  isAbstract: boolean | null | undefined
  includeInactive?: boolean
  limit?: number
  offset?: number
}>

export type ListLedgerElementsQuery = {
  elements: {
    elements: Array<{
      id: string
      code: string | null
      name: string
      description: string | null
      qname: string | null
      namespace: string | null
      trait: string | null
      subClassification: string | null
      balanceType: string
      periodType: string
      isAbstract: boolean
      elementType: string
      source: string
      taxonomyId: string | null
      parentId: string | null
      depth: number
      isActive: boolean
      externalId: string | null
      externalSource: string | null
    }>
    pagination: { total: number; limit: number; offset: number; hasMore: boolean }
  } | null
}

export type ListLedgerEntitiesQueryVariables = Exact<{
  source: string | null | undefined
}>

export type ListLedgerEntitiesQuery = {
  entities: Array<{
    id: string
    name: string
    legalName: string | null
    ticker: string | null
    cik: string | null
    industry: string | null
    entityType: string | null
    status: string
    isParent: boolean
    parentEntityId: string | null
    ownershipPct: number | null
    consolidationMethod: string
    entityRole: string
    joinedOn: string | null
    leftOn: string | null
    isFormer: boolean
    source: string
    sourceGraphId: string | null
    connectionId: string | null
    createdAt: string | null
    updatedAt: string | null
  }>
}

export type GetLedgerEntityQueryVariables = Exact<{
  entityId: string | null | undefined
}>

export type GetLedgerEntityQuery = {
  entity: {
    id: string
    name: string
    legalName: string | null
    uri: string | null
    cik: string | null
    ticker: string | null
    exchange: string | null
    sic: string | null
    sicDescription: string | null
    category: string | null
    stateOfIncorporation: string | null
    fiscalYearEnd: string | null
    taxId: string | null
    lei: string | null
    industry: string | null
    entityType: string | null
    reportingStyleId: string | null
    phone: string | null
    website: string | null
    status: string
    isParent: boolean
    parentEntityId: string | null
    ownershipPct: number | null
    consolidationMethod: string
    entityRole: string
    joinedOn: string | null
    leftOn: string | null
    isFormer: boolean
    source: string
    sourceId: string | null
    sourceGraphId: string | null
    connectionId: string | null
    addressLine1: string | null
    addressCity: string | null
    addressState: string | null
    addressPostalCode: string | null
    addressCountry: string | null
    createdAt: string | null
    updatedAt: string | null
  } | null
}

export type GetLedgerEventBlockQueryVariables = Exact<{
  id: string
}>

export type GetLedgerEventBlockQuery = {
  eventBlock: {
    id: string
    eventType: string
    eventCategory: string
    eventClass: string
    status: string
    occurredAt: string
    effectiveAt: string | null
    source: string
    externalId: string | null
    externalUrl: string | null
    amount: number | null
    currency: string
    description: string | null
    metadata: unknown
    dimensionIds: Array<string>
    agentId: string | null
    resourceType: string | null
    resourceElementId: string | null
    replacedByEventId: string | null
    replacesEventId: string | null
    obligatedByEventId: string | null
    dischargesEventId: string | null
    documentId: string | null
    createdAt: string
    createdBy: string
    triggeredEntries: Array<{
      id: string
      number: string | null
      type: string
      status: string
      postingDate: string
      memo: string | null
      provenance: string | null
      totalDebit: number
      totalCredit: number
      lineItems: Array<{
        id: string
        accountId: string
        accountName: string | null
        accountCode: string | null
        debitAmount: number
        creditAmount: number
        description: string | null
        lineOrder: number
      }>
    }>
  } | null
}

export type ListLedgerEventBlocksQueryVariables = Exact<{
  eventType: string | null | undefined
  eventCategory: string | null | undefined
  status: string | null | undefined
  agentId: string | null | undefined
  source: string | null | undefined
  externalId: string | null | undefined
  isReconcilingItem: boolean | null | undefined
  limit?: number
  offset?: number
  entityId: string | null | undefined
}>

export type ListLedgerEventBlocksQuery = {
  eventBlocks: Array<{
    id: string
    eventType: string
    eventCategory: string
    eventClass: string
    status: string
    occurredAt: string
    effectiveAt: string | null
    source: string
    externalId: string | null
    externalUrl: string | null
    amount: number | null
    currency: string
    description: string | null
    metadata: unknown
    dimensionIds: Array<string>
    agentId: string | null
    resourceType: string | null
    resourceElementId: string | null
    replacedByEventId: string | null
    replacesEventId: string | null
    obligatedByEventId: string | null
    dischargesEventId: string | null
    documentId: string | null
    createdAt: string
    createdBy: string
  }>
}

export type EventHandlerFieldsFragment = {
  id: string
  name: string
  description: string | null
  eventType: string
  eventCategory: string | null
  matchSource: string | null
  matchAgentType: string | null
  matchResourceType: string | null
  matchMetadataExpression: unknown
  transactionTemplate: unknown
  priority: number
  isActive: boolean
  origin: string
  suggestedBy: string | null
  confidence: number | null
  approvedBy: string | null
  approvedAt: string | null
  awaitingApproval: boolean
  createdAt: string | null
  updatedAt: string | null
  createdBy: string | null
}

export type ListLedgerEventHandlersQueryVariables = Exact<{
  eventType: string | null | undefined
  isActive: boolean | null | undefined
  awaitingApproval: boolean | null | undefined
  limit?: number
  offset?: number
}>

export type ListLedgerEventHandlersQuery = {
  eventHandlers: {
    eventHandlers: Array<{
      id: string
      name: string
      description: string | null
      eventType: string
      eventCategory: string | null
      matchSource: string | null
      matchAgentType: string | null
      matchResourceType: string | null
      matchMetadataExpression: unknown
      transactionTemplate: unknown
      priority: number
      isActive: boolean
      origin: string
      suggestedBy: string | null
      confidence: number | null
      approvedBy: string | null
      approvedAt: string | null
      awaitingApproval: boolean
      createdAt: string | null
      updatedAt: string | null
      createdBy: string | null
    }>
    pagination: { total: number; limit: number; offset: number; hasMore: boolean }
  } | null
}

export type GetLedgerEventHandlerQueryVariables = Exact<{
  id: string
}>

export type GetLedgerEventHandlerQuery = {
  eventHandler: {
    id: string
    name: string
    description: string | null
    eventType: string
    eventCategory: string | null
    matchSource: string | null
    matchAgentType: string | null
    matchResourceType: string | null
    matchMetadataExpression: unknown
    transactionTemplate: unknown
    priority: number
    isActive: boolean
    origin: string
    suggestedBy: string | null
    confidence: number | null
    approvedBy: string | null
    approvedAt: string | null
    awaitingApproval: boolean
    createdAt: string | null
    updatedAt: string | null
    createdBy: string | null
  } | null
}

export type GetLedgerFiscalCalendarQueryVariables = Exact<{
  entityId: string | null | undefined
}>

export type GetLedgerFiscalCalendarQuery = {
  fiscalCalendar: {
    graphId: string
    entityId: string | null
    fiscalYearStartMonth: number
    closedThrough: string | null
    closeTarget: string | null
    gapPeriods: number
    catchUpSequence: Array<string>
    closeableNow: boolean
    blockers: Array<string>
    pendingObligationCount: number
    earliestPendingPeriod: string | null
    strandedObligationCount: number
    syncStaleDays: number | null
    reconcilingItemCount: number
    reconcilingItemSample: Array<string>
    unpostedSourceEventCount: number
    unpostedSourceEventSample: Array<string>
    unreconciledAccountCount: number
    unreconciledAccountSample: Array<string>
    scheduleMismatchCount: number
    scheduleMismatchSample: Array<string>
    unmappedAccountCount: number
    unmappedAccountSample: Array<string>
    heldBankLineCount: number
    heldBankLineSample: Array<string>
    settlementOffAccountCount: number
    settlementOffAccountSample: Array<string>
    groupOpenEntities: Array<string>
    groupPendingAdjustments: Array<string>
    groupUnexplained: Array<string>
    groupNotFooting: Array<string>
    lastCloseAt: string | null
    initializedAt: string | null
    lastSyncAt: string | null
    pendingObligationSample: Array<{
      eventId: string
      scheduleId: string | null
      scheduleName: string | null
      period: string
    }>
    strandedObligationSample: Array<{
      eventId: string
      scheduleId: string | null
      scheduleName: string | null
      period: string
    }>
    periods: Array<{
      name: string
      startDate: string
      endDate: string
      status: string
      closedAt: string | null
    }>
  } | null
}

export type FlowCandidatesQueryVariables = Exact<{
  entityId: string | null | undefined
}>

export type FlowCandidatesQuery = {
  flowCandidates: Array<{ elementId: string; qname: string; name: string; activity: string }>
}

export type ListIndustriesQueryVariables = Exact<{ [key: string]: never }>

export type ListIndustriesQuery = {
  industries: Array<{
    id: string
    parentId: string | null
    level: string
    label: string
    path: Array<string>
    carried: boolean
    replacedBy: string | null
  }>
}

export type GetInformationBlockQueryVariables = Exact<{
  id: string | number
  scenarioId: string | null | undefined
  series?: boolean
  entityId: string | null | undefined
}>

export type GetInformationBlockQuery = {
  informationBlock: {
    id: string
    blockType: string
    name: string
    displayName: string
    category: string
    taxonomyId: string | null
    taxonomyName: string | null
    entityId: string | null
    informationModel: { conceptArrangement: string | null; memberArrangement: string | null }
    artifact: {
      topic: string | null
      rendererNote: string | null
      template: unknown
      mechanics: unknown
    }
    elements: Array<{
      id: string
      qname: string | null
      name: string
      code: string | null
      elementType: string
      isAbstract: boolean
      isMonetary: boolean
      balanceType: string | null
      periodType: string | null
    }>
    connections: Array<{
      id: string
      fromElementId: string
      toElementId: string
      associationType: string
      arcrole: string | null
      orderValue: number | null
      weight: number | null
    }>
    facts: Array<{
      id: string
      elementId: string
      value: number | null
      textValue: string | null
      factType: string
      contentType: string | null
      periodStart: string | null
      periodEnd: string
      periodType: string
      unit: string | null
      factScope: string
      factSetId: string | null
      provenance: unknown
      frozenAt: string | null
    }>
    rules: Array<{
      id: string
      ruleCategory: string
      rulePattern: string | null
      ruleCheckKind: string | null
      ruleExpression: string
      ruleMessage: string | null
      ruleSeverity: string
      ruleOrigin: string
      ruleTarget: { targetKind: string; targetRefId: string } | null
      ruleVariables: Array<{ variableName: string; variableQname: string | null }>
    }>
    factSet: {
      id: string
      structureId: string | null
      periodStart: string | null
      periodEnd: string
      factsetType: string
      entityId: string
      reportId: string | null
      scenarioId: string | null
      provenance: unknown
    } | null
    verificationResults: Array<{
      id: string
      ruleId: string
      structureId: string | null
      factSetId: string | null
      status: string
      message: string | null
      periodStart: string | null
      periodEnd: string | null
      evaluatedAt: string | null
    }>
    verificationSummary: {
      total: number
      passed: number
      failed: number
      errored: number
      skipped: number
      byCategory: Array<{
        category: string
        total: number
        passed: number
        failed: number
        errored: number
        skipped: number
      }>
    } | null
    view: {
      rendering: {
        unmappedCount: number
        rows: Array<{
          elementId: string
          elementQname: string | null
          elementName: string
          classification: string | null
          balanceType: string | null
          itemType: string | null
          values: Array<number | null>
          textValue: string | null
          isSubtotal: boolean
          depth: number
        }>
        periods: Array<{
          start: string
          end: string
          label: string | null
          forecast: boolean | null
        }>
        validation: {
          passed: boolean
          checks: Array<string>
          failures: Array<string>
          warnings: Array<string>
        } | null
      } | null
      chart: {
        panels: Array<{
          label: string | null
          itemType: string | null
          kind: string
          series: Array<{ key: string; elementId: string; label: string }>
        }>
      } | null
    }
  } | null
}

export type GetInformationBlockWindowedQueryVariables = Exact<{
  id: string | number
  scenarioId: string | null | undefined
  series?: boolean
  seriesHistory: number | null | undefined
  seriesForecast: number | null | undefined
  entityId: string | null | undefined
}>

export type GetInformationBlockWindowedQuery = {
  informationBlock: {
    id: string
    blockType: string
    name: string
    displayName: string
    category: string
    taxonomyId: string | null
    taxonomyName: string | null
    entityId: string | null
    informationModel: { conceptArrangement: string | null; memberArrangement: string | null }
    artifact: {
      topic: string | null
      rendererNote: string | null
      template: unknown
      mechanics: unknown
    }
    elements: Array<{
      id: string
      qname: string | null
      name: string
      code: string | null
      elementType: string
      isAbstract: boolean
      isMonetary: boolean
      balanceType: string | null
      periodType: string | null
    }>
    connections: Array<{
      id: string
      fromElementId: string
      toElementId: string
      associationType: string
      arcrole: string | null
      orderValue: number | null
      weight: number | null
    }>
    facts: Array<{
      id: string
      elementId: string
      value: number | null
      textValue: string | null
      factType: string
      contentType: string | null
      periodStart: string | null
      periodEnd: string
      periodType: string
      unit: string | null
      factScope: string
      factSetId: string | null
      provenance: unknown
      frozenAt: string | null
    }>
    rules: Array<{
      id: string
      ruleCategory: string
      rulePattern: string | null
      ruleCheckKind: string | null
      ruleExpression: string
      ruleMessage: string | null
      ruleSeverity: string
      ruleOrigin: string
      ruleTarget: { targetKind: string; targetRefId: string } | null
      ruleVariables: Array<{ variableName: string; variableQname: string | null }>
    }>
    factSet: {
      id: string
      structureId: string | null
      periodStart: string | null
      periodEnd: string
      factsetType: string
      entityId: string
      reportId: string | null
      scenarioId: string | null
      provenance: unknown
    } | null
    verificationResults: Array<{
      id: string
      ruleId: string
      structureId: string | null
      factSetId: string | null
      status: string
      message: string | null
      periodStart: string | null
      periodEnd: string | null
      evaluatedAt: string | null
    }>
    verificationSummary: {
      total: number
      passed: number
      failed: number
      errored: number
      skipped: number
      byCategory: Array<{
        category: string
        total: number
        passed: number
        failed: number
        errored: number
        skipped: number
      }>
    } | null
    view: {
      rendering: {
        unmappedCount: number
        rows: Array<{
          elementId: string
          elementQname: string | null
          elementName: string
          classification: string | null
          balanceType: string | null
          itemType: string | null
          values: Array<number | null>
          textValue: string | null
          isSubtotal: boolean
          depth: number
        }>
        periods: Array<{
          start: string
          end: string
          label: string | null
          forecast: boolean | null
        }>
        validation: {
          passed: boolean
          checks: Array<string>
          failures: Array<string>
          warnings: Array<string>
        } | null
      } | null
      chart: {
        panels: Array<{
          label: string | null
          itemType: string | null
          kind: string
          series: Array<{ key: string; elementId: string; label: string }>
        }>
      } | null
    }
  } | null
}

export type ListInformationBlocksQueryVariables = Exact<{
  blockType: string | null | undefined
  category: string | null | undefined
  limit: number | null | undefined
  offset: number | null | undefined
  scenarioId: string | null | undefined
  entityId: string | null | undefined
}>

export type ListInformationBlocksQuery = {
  informationBlocks: Array<{
    id: string
    blockType: string
    name: string
    displayName: string
    category: string
    taxonomyId: string | null
    taxonomyName: string | null
    entityId: string | null
    informationModel: { conceptArrangement: string | null; memberArrangement: string | null }
    artifact: {
      topic: string | null
      rendererNote: string | null
      template: unknown
      mechanics: unknown
    }
    elements: Array<{
      id: string
      qname: string | null
      name: string
      code: string | null
      elementType: string
      isAbstract: boolean
      isMonetary: boolean
      balanceType: string | null
      periodType: string | null
    }>
    connections: Array<{
      id: string
      fromElementId: string
      toElementId: string
      associationType: string
      arcrole: string | null
      orderValue: number | null
      weight: number | null
    }>
    facts: Array<{
      id: string
      elementId: string
      value: number | null
      textValue: string | null
      factType: string
      contentType: string | null
      periodStart: string | null
      periodEnd: string
      periodType: string
      unit: string | null
      factScope: string
      factSetId: string | null
      provenance: unknown
      frozenAt: string | null
    }>
    rules: Array<{
      id: string
      ruleCategory: string
      rulePattern: string | null
      ruleCheckKind: string | null
      ruleExpression: string
      ruleMessage: string | null
      ruleSeverity: string
      ruleOrigin: string
      ruleTarget: { targetKind: string; targetRefId: string } | null
      ruleVariables: Array<{ variableName: string; variableQname: string | null }>
    }>
    factSet: {
      id: string
      structureId: string | null
      periodStart: string | null
      periodEnd: string
      factsetType: string
      entityId: string
      reportId: string | null
      scenarioId: string | null
      provenance: unknown
    } | null
    verificationResults: Array<{
      id: string
      ruleId: string
      structureId: string | null
      factSetId: string | null
      status: string
      message: string | null
      periodStart: string | null
      periodEnd: string | null
      evaluatedAt: string | null
    }>
    verificationSummary: {
      total: number
      passed: number
      failed: number
      errored: number
      skipped: number
      byCategory: Array<{
        category: string
        total: number
        passed: number
        failed: number
        errored: number
        skipped: number
      }>
    } | null
    view: {
      rendering: {
        unmappedCount: number
        rows: Array<{
          elementId: string
          elementQname: string | null
          elementName: string
          classification: string | null
          balanceType: string | null
          itemType: string | null
          values: Array<number | null>
          textValue: string | null
          isSubtotal: boolean
          depth: number
        }>
        periods: Array<{
          start: string
          end: string
          label: string | null
          forecast: boolean | null
        }>
        validation: {
          passed: boolean
          checks: Array<string>
          failures: Array<string>
          warnings: Array<string>
        } | null
      } | null
      chart: {
        panels: Array<{
          label: string | null
          itemType: string | null
          kind: string
          series: Array<{ key: string; elementId: string; label: string }>
        }>
      } | null
    }
  }>
}

export type ListInformationBlockSummariesQueryVariables = Exact<{
  blockType: string | null | undefined
  category: string | null | undefined
  limit: number | null | undefined
  offset: number | null | undefined
  scenarioId: string | null | undefined
  entityId: string | null | undefined
}>

export type ListInformationBlockSummariesQuery = {
  informationBlockSummaries: Array<{
    id: string
    blockType: string
    name: string
    displayName: string
    category: string
    taxonomyId: string | null
    taxonomyName: string | null
    entityId: string | null
    factCount: number
    connectionCount: number
  }>
}

export type ListLedgerJournalEntriesQueryVariables = Exact<{
  startDate: string | null | undefined
  endDate: string | null | undefined
  status: string | null | undefined
  type: string | null | undefined
  provenance: string | null | undefined
  transactionId: string | null | undefined
  limit?: number
  offset?: number
  entityId: string | null | undefined
}>

export type ListLedgerJournalEntriesQuery = {
  journalEntries: {
    entries: Array<{
      id: string
      number: string | null
      transactionId: string | null
      type: string
      status: string
      postingDate: string
      memo: string | null
      provenance: string | null
      sourceStructureId: string | null
      sourceStructureName: string | null
      triggeredByEventId: string | null
      triggeredByEventType: string | null
      reversalOf: string | null
      postedAt: string | null
      totalDebit: number
      totalCredit: number
      balanced: boolean
      lineItems: Array<{
        id: string
        accountId: string
        accountName: string | null
        accountCode: string | null
        debitAmount: number
        creditAmount: number
        description: string | null
        lineOrder: number
        flowQname: string | null
        dimensions: Array<{ id: string; dimensionType: string; name: string }>
      }>
    }>
    pagination: { total: number; limit: number; offset: number; hasMore: boolean }
  } | null
}

export type GetLedgerMappedTrialBalanceQueryVariables = Exact<{
  mappingId: string
  startDate: string | null | undefined
  endDate: string | null | undefined
}>

export type GetLedgerMappedTrialBalanceQuery = {
  mappedTrialBalance: {
    mappingId: string
    totalDebits: number
    totalCredits: number
    rows: Array<{
      reportingElementId: string
      qname: string
      reportingName: string
      trait: string | null
      balanceType: string | null
      totalDebits: number
      totalCredits: number
      netBalance: number
      partOf: string | null
    }>
  } | null
}

export type GetLedgerMappingQueryVariables = Exact<{
  mappingId: string
}>

export type GetLedgerMappingQuery = {
  mapping: {
    id: string
    name: string
    blockType: string
    taxonomyId: string
    totalAssociations: number
    associations: Array<{
      id: string
      structureId: string
      fromElementId: string
      fromElementName: string | null
      fromElementQname: string | null
      toElementId: string
      toElementName: string | null
      toElementQname: string | null
      associationType: string
      orderValue: number | null
      weight: number | null
      confidence: number | null
      suggestedBy: string | null
      approvedBy: string | null
    }>
  } | null
}

export type MappingCandidatesQueryVariables = Exact<{
  classification: string
  entityId: string | null | undefined
}>

export type MappingCandidatesQuery = {
  mappingCandidates: Array<{ id: string; name: string; qname: string | null; trait: string | null }>
}

export type GetLedgerMappingCoverageQueryVariables = Exact<{
  mappingId: string
}>

export type GetLedgerMappingCoverageQuery = {
  mappingCoverage: {
    mappingId: string
    totalCoaElements: number
    mappedCount: number
    unmappedCount: number
    coveragePercent: number
    highConfidence: number
    mediumConfidence: number
    lowConfidence: number
    unreachableCount: number
    unreachable: Array<{
      coaElementId: string
      coaQname: string | null
      coaCode: string | null
      coaName: string | null
      targetElementId: string
      targetQname: string | null
      targetName: string | null
    }>
  } | null
}

export type ListLedgerMappingsQueryVariables = Exact<{
  entityId: string | null | undefined
}>

export type ListLedgerMappingsQuery = {
  mappings: {
    structures: Array<{
      id: string
      name: string
      description: string | null
      blockType: string
      taxonomyId: string
      isActive: boolean
      framework: string | null
      entityId: string | null
    }>
  } | null
}

export type GetLedgerPeriodCloseStatusQueryVariables = Exact<{
  periodStart: string
  periodEnd: string
  entityId: string | null | undefined
}>

export type GetLedgerPeriodCloseStatusQuery = {
  periodCloseStatus: {
    fiscalPeriodStart: string
    fiscalPeriodEnd: string
    periodStatus: string
    totalDraft: number
    totalPosted: number
    schedules: Array<{
      structureId: string
      structureName: string
      amount: number
      status: string
      entryId: string | null
      reversalEntryId: string | null
      reversalStatus: string | null
    }>
  } | null
}

export type GetLedgerPeriodDraftsQueryVariables = Exact<{
  period: string
  entityId: string | null | undefined
}>

export type GetLedgerPeriodDraftsQuery = {
  periodDrafts: {
    period: string
    periodStart: string
    periodEnd: string
    draftCount: number
    totalDebit: number
    totalCredit: number
    allBalanced: boolean
    qbWritebackConnectionId: string | null
    qbWritePolicy: string | null
    qbPublishCount: number
    localOnlyCount: number
    drafts: Array<{
      entryId: string
      postingDate: string
      type: string
      memo: string | null
      provenance: string | null
      sourceStructureId: string | null
      sourceStructureName: string | null
      totalDebit: number
      totalCredit: number
      balanced: boolean
      willPublishToQb: boolean
      lineItems: Array<{
        lineItemId: string
        elementId: string
        elementCode: string | null
        elementName: string
        debitAmount: number
        creditAmount: number
        description: string | null
      }>
    }>
  } | null
}

export type GetLedgerPublishListQueryVariables = Exact<{
  listId: string
}>

export type GetLedgerPublishListQuery = {
  publishList: {
    id: string
    name: string
    description: string | null
    memberCount: number
    createdBy: string
    createdAt: string
    updatedAt: string
    members: Array<{
      id: string
      targetGraphId: string
      targetGraphName: string | null
      targetOrgName: string | null
      addedBy: string
      addedAt: string
    }>
  } | null
}

export type ListLedgerPublishListsQueryVariables = Exact<{
  limit?: number
  offset?: number
}>

export type ListLedgerPublishListsQuery = {
  publishLists: {
    publishLists: Array<{
      id: string
      name: string
      description: string | null
      memberCount: number
      createdBy: string
      createdAt: string
      updatedAt: string
    }>
    pagination: { total: number; limit: number; offset: number; hasMore: boolean }
  } | null
}

export type ListLedgerReconciliationsQueryVariables = Exact<{
  period: string
  entityId: string | null | undefined
}>

export type ListLedgerReconciliationsQuery = {
  reconciliations: {
    period: string
    asOf: string
    notes: Array<string>
    reconciliations: Array<{
      structureId: string
      name: string
      scope: string
      method: string
      elementId: string | null
      requiredForClose: boolean
      materiality: number
      statementCycle: string | null
      period: string
      asOf: string
      status: string
      unreconciledDifference: number | null
      accountsCompared: number | null
      accountsDifferent: number | null
      ledgerBalance: number | null
      independentBalance: number | null
      balanceAsOf: string | null
      source: string | null
      comparedAt: string | null
      factSetId: string | null
      comparedBy: string | null
      comparedVia: string | null
      reviewRequired: boolean
      separateReviewer: boolean
      reviewedBy: string | null
      reviewedAt: string | null
      selfReviewed: boolean | null
      components: Array<{
        name: string
        amount: number
        kind: string | null
        postingDate: string | null
        entryId: string | null
        structureId: string | null
        eventId: string | null
        documentId: string | null
        note: string | null
      }>
      rollForward: {
        statementAsOf: string
        through: string
        bankLines: number
        bankActivity: number
        bankBalance: number
        ledgerBalance: number
        outstanding: number
        feedBalance: number | null
        feedBalanceReadOn: string | null
      } | null
      differences: Array<{
        elementId: string | null
        accountCode: string | null
        accountName: string
        sourceAccountId: string | null
        statement: string | null
        ledgerBalance: number
        independentBalance: number
        difference: number
        status: string
        asOf: string | null
        components: Array<{
          name: string
          amount: number
          kind: string | null
          postingDate: string | null
          entryId: string | null
          structureId: string | null
          eventId: string | null
          documentId: string | null
          note: string | null
        }>
        rollForward: {
          statementAsOf: string
          through: string
          bankLines: number
          bankActivity: number
          bankBalance: number
          ledgerBalance: number
          outstanding: number
          feedBalance: number | null
          feedBalanceReadOn: string | null
        } | null
      }>
    }>
  } | null
}

export type GetLedgerReportQueryVariables = Exact<{
  reportId: string
}>

export type GetLedgerReportQuery = {
  report: {
    id: string
    name: string
    entityId: string | null
    taxonomyId: string
    generationStatus: string
    periodType: string
    periodStart: string | null
    periodEnd: string | null
    comparative: boolean
    mappingId: string | null
    aiGenerated: boolean
    createdAt: string
    lastGenerated: string | null
    entityName: string | null
    sourceGraphId: string | null
    sourceReportId: string | null
    sharedAt: string | null
    origin: string
    periods: Array<{ start: string; end: string; label: string }> | null
    structures: Array<{ id: string; name: string; blockType: string }>
  } | null
}

export type GetLedgerReportDownloadUrlQueryVariables = Exact<{
  reportId: string
  format?: ReportDownloadFormat | null | undefined
  expiresIn?: number | null | undefined
}>

export type GetLedgerReportDownloadUrlQuery = {
  reportDownloadUrl: {
    downloadUrl: string
    expiresAt: string
    contentType: string
    format: string
    generationCount: number
  } | null
}

export type GetLedgerReportPackageQueryVariables = Exact<{
  reportId: string
}>

export type GetLedgerReportPackageQuery = {
  reportPackage: {
    id: string
    name: string
    description: string | null
    taxonomyId: string
    periodType: string
    periodStart: string | null
    periodEnd: string | null
    generationStatus: string
    lastGenerated: string | null
    filingStatus: string
    filedAt: string | null
    filedBy: string | null
    supersedesId: string | null
    supersededById: string | null
    sourceGraphId: string | null
    sourceReportId: string | null
    sharedAt: string | null
    origin: string
    entityName: string | null
    aiGenerated: boolean
    createdAt: string
    createdBy: string
    items: Array<{
      factSetId: string
      structureId: string | null
      displayOrder: number
      block: {
        id: string
        blockType: string
        name: string
        displayName: string
        category: string
        taxonomyId: string | null
        taxonomyName: string | null
        entityId: string | null
        informationModel: { conceptArrangement: string | null; memberArrangement: string | null }
        artifact: {
          topic: string | null
          rendererNote: string | null
          template: unknown
          mechanics: unknown
        }
        elements: Array<{
          id: string
          qname: string | null
          name: string
          code: string | null
          elementType: string
          isAbstract: boolean
          isMonetary: boolean
          balanceType: string | null
          periodType: string | null
        }>
        connections: Array<{
          id: string
          fromElementId: string
          toElementId: string
          associationType: string
          arcrole: string | null
          orderValue: number | null
          weight: number | null
        }>
        facts: Array<{
          id: string
          elementId: string
          value: number | null
          textValue: string | null
          factType: string
          contentType: string | null
          periodStart: string | null
          periodEnd: string
          periodType: string
          unit: string | null
          factScope: string
          factSetId: string | null
          provenance: unknown
          frozenAt: string | null
        }>
        rules: Array<{
          id: string
          ruleCategory: string
          rulePattern: string | null
          ruleCheckKind: string | null
          ruleExpression: string
          ruleMessage: string | null
          ruleSeverity: string
          ruleOrigin: string
          ruleTarget: { targetKind: string; targetRefId: string } | null
          ruleVariables: Array<{ variableName: string; variableQname: string | null }>
        }>
        factSet: {
          id: string
          structureId: string | null
          periodStart: string | null
          periodEnd: string
          factsetType: string
          entityId: string
          reportId: string | null
          scenarioId: string | null
          provenance: unknown
        } | null
        verificationResults: Array<{
          id: string
          ruleId: string
          structureId: string | null
          factSetId: string | null
          status: string
          message: string | null
          periodStart: string | null
          periodEnd: string | null
          evaluatedAt: string | null
        }>
        verificationSummary: {
          total: number
          passed: number
          failed: number
          errored: number
          skipped: number
          byCategory: Array<{
            category: string
            total: number
            passed: number
            failed: number
            errored: number
            skipped: number
          }>
        } | null
        view: {
          rendering: {
            unmappedCount: number
            rows: Array<{
              elementId: string
              elementQname: string | null
              elementName: string
              classification: string | null
              balanceType: string | null
              itemType: string | null
              values: Array<number | null>
              textValue: string | null
              isSubtotal: boolean
              depth: number
            }>
            periods: Array<{
              start: string
              end: string
              label: string | null
              forecast: boolean | null
            }>
            validation: {
              passed: boolean
              checks: Array<string>
              failures: Array<string>
              warnings: Array<string>
            } | null
          } | null
          chart: {
            panels: Array<{
              label: string | null
              itemType: string | null
              kind: string
              series: Array<{ key: string; elementId: string; label: string }>
            }>
          } | null
        }
      }
    }>
  } | null
}

export type ListLedgerReportSharesQueryVariables = Exact<{
  reportId: string | null | undefined
  includeRevoked?: boolean
  limit?: number
  offset?: number
}>

export type ListLedgerReportSharesQuery = {
  reportShares: {
    reportShares: Array<{
      id: string
      reportId: string
      targetGraphId: string
      targetGraphName: string | null
      sharedBy: string
      sharedAt: string
      revokedAt: string | null
      factCount: number
    }>
    pagination: { total: number; limit: number; offset: number; hasMore: boolean }
  } | null
}

export type GetLedgerReportingTaxonomyQueryVariables = Exact<{ [key: string]: never }>

export type GetLedgerReportingTaxonomyQuery = {
  reportingTaxonomy: {
    id: string
    name: string
    description: string | null
    taxonomyType: string
    version: string | null
    standard: string | null
    namespaceUri: string | null
    isShared: boolean
    isActive: boolean
    isLocked: boolean
    sourceTaxonomyId: string | null
    targetTaxonomyId: string | null
  } | null
}

export type ListLedgerReportsQueryVariables = Exact<{
  lifecycle?: ReportLifecycle
  entityId: string | null | undefined
  structures?: boolean
}>

export type ListLedgerReportsQuery = {
  reports: {
    reports: Array<{
      id: string
      name: string
      entityId: string | null
      taxonomyId: string
      generationStatus: string
      filingStatus: string
      periodType: string
      periodStart: string | null
      periodEnd: string | null
      comparative: boolean
      mappingId: string | null
      aiGenerated: boolean
      createdAt: string
      lastGenerated: string | null
      entityName: string | null
      sourceGraphId: string | null
      sourceReportId: string | null
      sharedAt: string | null
      origin: string
      periods: Array<{ start: string; end: string; label: string }> | null
      structures?: Array<{ id: string; name: string; blockType: string }>
    }>
  } | null
}

export type GetLedgerStatementQueryVariables = Exact<{
  reportId: string
  blockType: string
}>

export type GetLedgerStatementQuery = {
  statement: {
    reportId: string
    structureId: string
    structureName: string
    blockType: string
    unmappedCount: number
    periods: Array<{ start: string; end: string; label: string }>
    rows: Array<{
      elementId: string
      elementQname: string
      elementName: string
      trait: string | null
      values: Array<number | null>
      isSubtotal: boolean
      depth: number
    }>
    validation: {
      passed: boolean
      checks: Array<string>
      failures: Array<string>
      warnings: Array<string>
    } | null
  } | null
}

export type ListLedgerStructuresQueryVariables = Exact<{
  taxonomyId: string | null | undefined
  blockType: string | null | undefined
}>

export type ListLedgerStructuresQuery = {
  structures: {
    structures: Array<{
      id: string
      name: string
      description: string | null
      blockType: string
      taxonomyId: string
      isActive: boolean
      framework: string | null
    }>
  } | null
}

export type GetLedgerSummaryQueryVariables = Exact<{
  entityId: string | null | undefined
}>

export type GetLedgerSummaryQuery = {
  summary: {
    graphId: string
    entityId: string | null
    accountCount: number
    transactionCount: number
    entryCount: number
    lineItemCount: number
    earliestTransactionDate: string | null
    latestTransactionDate: string | null
    connectionCount: number
    lastSyncAt: string | null
  } | null
}

export type ListLedgerTaxonomiesQueryVariables = Exact<{
  taxonomyType: string | null | undefined
}>

export type ListLedgerTaxonomiesQuery = {
  taxonomies: {
    taxonomies: Array<{
      id: string
      name: string
      description: string | null
      taxonomyType: string
      version: string | null
      standard: string | null
      namespaceUri: string | null
      isShared: boolean
      isActive: boolean
      isLocked: boolean
      sourceTaxonomyId: string | null
      targetTaxonomyId: string | null
    }>
  } | null
}

export type GetLedgerTransactionQueryVariables = Exact<{
  transactionId: string
}>

export type GetLedgerTransactionQuery = {
  transaction: {
    id: string
    number: string | null
    type: string
    category: string | null
    amount: number
    currency: string
    date: string
    dueDate: string | null
    merchantName: string | null
    referenceNumber: string | null
    description: string | null
    source: string
    sourceId: string | null
    status: string
    postedAt: string | null
    entries: Array<{
      id: string
      number: string | null
      type: string
      postingDate: string
      memo: string | null
      status: string
      postedAt: string | null
      lineItems: Array<{
        id: string
        accountId: string
        accountName: string | null
        accountCode: string | null
        debitAmount: number
        creditAmount: number
        description: string | null
        lineOrder: number
        flowQname: string | null
        dimensions: Array<{ id: string; dimensionType: string; name: string }>
      }>
    }>
  } | null
}

export type ListLedgerTransactionsQueryVariables = Exact<{
  type: string | null | undefined
  startDate: string | null | undefined
  endDate: string | null | undefined
  limit?: number
  offset?: number
  entityId: string | null | undefined
}>

export type ListLedgerTransactionsQuery = {
  transactions: {
    transactions: Array<{
      id: string
      number: string | null
      type: string
      category: string | null
      amount: number
      currency: string
      date: string
      dueDate: string | null
      merchantName: string | null
      referenceNumber: string | null
      description: string | null
      source: string
      status: string
    }>
    pagination: { total: number; limit: number; offset: number; hasMore: boolean }
  } | null
}

export type GetLedgerTrialBalanceQueryVariables = Exact<{
  startDate: string | null | undefined
  endDate: string | null | undefined
  entityId: string | null | undefined
  dimensionType: string | null | undefined
  dimensionMemberId: string | null | undefined
}>

export type GetLedgerTrialBalanceQuery = {
  trialBalance: {
    totalDebits: number
    totalCredits: number
    sliced: boolean
    rows: Array<{
      accountId: string
      accountCode: string
      accountName: string
      trait: string | null
      accountType: string | null
      totalDebits: number
      totalCredits: number
      netBalance: number
    }>
  } | null
}

export type ListLedgerUnmappedElementsQueryVariables = Exact<{
  mappingId: string | null | undefined
}>

export type ListLedgerUnmappedElementsQuery = {
  unmappedElements: Array<{
    id: string
    code: string | null
    name: string
    trait: string | null
    balanceType: string
    externalSource: string | null
    suggestedTargets: Array<{
      elementId: string
      qname: string
      name: string
      confidence: number | null
    }>
    netsAgainst: {
      elementId: string
      qname: string
      name: string
      confidence: number | null
    } | null
  }>
}

export type ListLibraryTaxonomyArcsQueryVariables = Exact<{
  taxonomyId: string | number
  associationType: string | null | undefined
  structureId: string | number | null | undefined
  limit?: number
  offset?: number
}>

export type ListLibraryTaxonomyArcsQuery = {
  libraryTaxonomyArcCount: number
  libraryTaxonomyArcs: Array<{
    id: string
    structureId: string
    structureName: string | null
    fromElementId: string
    fromElementQname: string | null
    fromElementName: string | null
    fromElementTrait: string | null
    fromElementIsAbstract: boolean | null
    toElementId: string
    toElementQname: string | null
    toElementName: string | null
    toElementTrait: string | null
    toElementIsAbstract: boolean | null
    associationType: string
    arcrole: string | null
    orderValue: number | null
    weight: number | null
  }>
}

export type GetLibraryElementArcsQueryVariables = Exact<{
  id: string | number
}>

export type GetLibraryElementArcsQuery = {
  libraryElementArcs: Array<{
    id: string
    direction: string
    associationType: string
    arcrole: string | null
    taxonomyId: string | null
    taxonomyStandard: string | null
    taxonomyName: string | null
    structureId: string | null
    structureName: string | null
    peer: { id: string; qname: string; name: string; trait: string | null; source: string }
  }>
}

export type GetLibraryElementClassificationsQueryVariables = Exact<{
  id: string | number
}>

export type GetLibraryElementClassificationsQuery = {
  libraryElementClassifications: Array<{
    category: string
    identifier: string
    name: string | null
    isPrimary: boolean
  }>
}

export type GetLibraryElementEquivalentsQueryVariables = Exact<{
  id: string | number
}>

export type GetLibraryElementEquivalentsQuery = {
  libraryElementEquivalents: {
    element: { id: string; qname: string; name: string; trait: string | null; source: string }
    equivalents: Array<{
      id: string
      qname: string
      name: string
      trait: string | null
      source: string
    }>
  } | null
}

export type ListLibraryElementsQueryVariables = Exact<{
  taxonomyId: string | number | null | undefined
  source: string | null | undefined
  classification: string | null | undefined
  activityType: string | null | undefined
  elementType: string | null | undefined
  isAbstract: boolean | null | undefined
  limit?: number
  offset?: number
  includeLabels?: boolean
  includeReferences?: boolean
}>

export type ListLibraryElementsQuery = {
  libraryElements: Array<{
    id: string
    qname: string
    namespace: string | null
    name: string
    trait: string | null
    balanceType: string
    periodType: string
    isAbstract: boolean
    isMonetary: boolean
    elementType: string
    source: string
    taxonomyId: string | null
    parentId: string | null
    labels?: Array<{ role: string; language: string; text: string }>
    references?: Array<{ refType: string | null; citation: string; uri: string | null }>
  }>
}

export type SearchLibraryElementsQueryVariables = Exact<{
  query: string
  source: string | null | undefined
  limit?: number
}>

export type SearchLibraryElementsQuery = {
  searchLibraryElements: Array<{
    id: string
    qname: string
    namespace: string | null
    name: string
    trait: string | null
    balanceType: string
    periodType: string
    isAbstract: boolean
    isMonetary: boolean
    elementType: string
    source: string
    taxonomyId: string | null
    parentId: string | null
    labels: Array<{ role: string; language: string; text: string }>
    references: Array<{ refType: string | null; citation: string; uri: string | null }>
  }>
}

export type GetLibraryElementQueryVariables = Exact<{
  id: string | number | null | undefined
  qname: string | null | undefined
}>

export type GetLibraryElementQuery = {
  libraryElement: {
    id: string
    qname: string
    namespace: string | null
    name: string
    trait: string | null
    balanceType: string
    periodType: string
    isAbstract: boolean
    isMonetary: boolean
    elementType: string
    source: string
    taxonomyId: string | null
    parentId: string | null
    labels: Array<{ role: string; language: string; text: string }>
    references: Array<{ refType: string | null; citation: string; uri: string | null }>
  } | null
}

export type ListLibraryStructuresQueryVariables = Exact<{
  taxonomyId: string | number | null | undefined
  blockType: string | null | undefined
}>

export type ListLibraryStructuresQuery = {
  libraryStructures: Array<{
    id: string
    name: string
    blockType: string
    taxonomyId: string
    roleUri: string | null
    isActive: boolean
  }>
}

export type GetLibraryStructureQueryVariables = Exact<{
  id: string | number
}>

export type GetLibraryStructureQuery = {
  libraryStructure: {
    id: string
    name: string
    blockType: string
    taxonomyId: string
    roleUri: string | null
    isActive: boolean
  } | null
}

export type ListLibraryTaxonomiesQueryVariables = Exact<{
  standard: string | null | undefined
  includeElementCount?: boolean
}>

export type ListLibraryTaxonomiesQuery = {
  libraryTaxonomies: Array<{
    id: string
    name: string
    description: string | null
    standard: string | null
    version: string | null
    namespaceUri: string | null
    taxonomyType: string
    isShared: boolean
    isActive: boolean
    isLocked: boolean
    elementCount: number | null
  }>
}

export type GetLibraryTaxonomyQueryVariables = Exact<{
  id: string | number | null | undefined
  standard: string | null | undefined
  version: string | null | undefined
  includeElementCount?: boolean
}>

export type GetLibraryTaxonomyQuery = {
  libraryTaxonomy: {
    id: string
    name: string
    description: string | null
    standard: string | null
    version: string | null
    namespaceUri: string | null
    taxonomyType: string
    isShared: boolean
    isActive: boolean
    isLocked: boolean
    elementCount: number | null
  } | null
}

export const RegisterLineFieldsFragmentDoc = {
  kind: 'Document',
  definitions: [
    {
      kind: 'FragmentDefinition',
      name: { kind: 'Name', value: 'RegisterLineFields' },
      typeCondition: { kind: 'NamedType', name: { kind: 'Name', value: 'RegisterLine' } },
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          { kind: 'Field', name: { kind: 'Name', value: 'lineId' } },
          { kind: 'Field', name: { kind: 'Name', value: 'entryId' } },
          { kind: 'Field', name: { kind: 'Name', value: 'entryNumber' } },
          { kind: 'Field', name: { kind: 'Name', value: 'postingDate' } },
          { kind: 'Field', name: { kind: 'Name', value: 'entryType' } },
          { kind: 'Field', name: { kind: 'Name', value: 'provenance' } },
          { kind: 'Field', name: { kind: 'Name', value: 'status' } },
          { kind: 'Field', name: { kind: 'Name', value: 'memo' } },
          { kind: 'Field', name: { kind: 'Name', value: 'description' } },
          { kind: 'Field', name: { kind: 'Name', value: 'debit' } },
          { kind: 'Field', name: { kind: 'Name', value: 'credit' } },
          { kind: 'Field', name: { kind: 'Name', value: 'balance' } },
          { kind: 'Field', name: { kind: 'Name', value: 'triggeredByEventId' } },
          { kind: 'Field', name: { kind: 'Name', value: 'triggeredByEventType' } },
          { kind: 'Field', name: { kind: 'Name', value: 'reversalOf' } },
          { kind: 'Field', name: { kind: 'Name', value: 'reversedBy' } },
          { kind: 'Field', name: { kind: 'Name', value: 'agentId' } },
          { kind: 'Field', name: { kind: 'Name', value: 'agentName' } },
          { kind: 'Field', name: { kind: 'Name', value: 'flowElementId' } },
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'dimensions' },
            selectionSet: {
              kind: 'SelectionSet',
              selections: [
                { kind: 'Field', name: { kind: 'Name', value: 'id' } },
                { kind: 'Field', name: { kind: 'Name', value: 'dimensionType' } },
                { kind: 'Field', name: { kind: 'Name', value: 'name' } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<RegisterLineFieldsFragment, unknown>
export const AgingBucketsFieldsFragmentDoc = {
  kind: 'Document',
  definitions: [
    {
      kind: 'FragmentDefinition',
      name: { kind: 'Name', value: 'AgingBucketsFields' },
      typeCondition: { kind: 'NamedType', name: { kind: 'Name', value: 'AgingBuckets' } },
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          { kind: 'Field', name: { kind: 'Name', value: 'currentCents' } },
          { kind: 'Field', name: { kind: 'Name', value: 'oneToThirtyCents' } },
          { kind: 'Field', name: { kind: 'Name', value: 'thirtyOneToSixtyCents' } },
          { kind: 'Field', name: { kind: 'Name', value: 'sixtyOneToNinetyCents' } },
          { kind: 'Field', name: { kind: 'Name', value: 'overNinetyCents' } },
          { kind: 'Field', name: { kind: 'Name', value: 'unappliedCreditCents' } },
          { kind: 'Field', name: { kind: 'Name', value: 'totalCents' } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<AgingBucketsFieldsFragment, unknown>
export const OpenItemFieldsFragmentDoc = {
  kind: 'Document',
  definitions: [
    {
      kind: 'FragmentDefinition',
      name: { kind: 'Name', value: 'OpenItemFields' },
      typeCondition: { kind: 'NamedType', name: { kind: 'Name', value: 'OpenItem' } },
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          { kind: 'Field', name: { kind: 'Name', value: 'eventId' } },
          { kind: 'Field', name: { kind: 'Name', value: 'entityId' } },
          { kind: 'Field', name: { kind: 'Name', value: 'agentId' } },
          { kind: 'Field', name: { kind: 'Name', value: 'occurredOn' } },
          { kind: 'Field', name: { kind: 'Name', value: 'documentNumber' } },
          { kind: 'Field', name: { kind: 'Name', value: 'description' } },
          { kind: 'Field', name: { kind: 'Name', value: 'originalCents' } },
          { kind: 'Field', name: { kind: 'Name', value: 'settledCents' } },
          { kind: 'Field', name: { kind: 'Name', value: 'openCents' } },
          { kind: 'Field', name: { kind: 'Name', value: 'currency' } },
          { kind: 'Field', name: { kind: 'Name', value: 'dueDate' } },
          { kind: 'Field', name: { kind: 'Name', value: 'dueDateBasis' } },
          { kind: 'Field', name: { kind: 'Name', value: 'daysPastDue' } },
          { kind: 'Field', name: { kind: 'Name', value: 'bucket' } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<OpenItemFieldsFragment, unknown>
export const AgedBalancesFieldsFragmentDoc = {
  kind: 'Document',
  definitions: [
    {
      kind: 'FragmentDefinition',
      name: { kind: 'Name', value: 'AgedBalancesFields' },
      typeCondition: { kind: 'NamedType', name: { kind: 'Name', value: 'AgedBalances' } },
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          { kind: 'Field', name: { kind: 'Name', value: 'kind' } },
          { kind: 'Field', name: { kind: 'Name', value: 'asOf' } },
          { kind: 'Field', name: { kind: 'Name', value: 'scope' } },
          { kind: 'Field', name: { kind: 'Name', value: 'entityId' } },
          { kind: 'Field', name: { kind: 'Name', value: 'memberEntityIds' } },
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'buckets' },
            selectionSet: {
              kind: 'SelectionSet',
              selections: [
                { kind: 'FragmentSpread', name: { kind: 'Name', value: 'AgingBucketsFields' } },
              ],
            },
          },
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'agents' },
            selectionSet: {
              kind: 'SelectionSet',
              selections: [
                { kind: 'Field', name: { kind: 'Name', value: 'agentId' } },
                { kind: 'Field', name: { kind: 'Name', value: 'agentName' } },
                { kind: 'Field', name: { kind: 'Name', value: 'openItemCount' } },
                { kind: 'Field', name: { kind: 'Name', value: 'oldestDueDate' } },
                {
                  kind: 'Field',
                  name: { kind: 'Name', value: 'buckets' },
                  selectionSet: {
                    kind: 'SelectionSet',
                    selections: [
                      {
                        kind: 'FragmentSpread',
                        name: { kind: 'Name', value: 'AgingBucketsFields' },
                      },
                    ],
                  },
                },
              ],
            },
          },
          { kind: 'Field', name: { kind: 'Name', value: 'defaultedDueDateCount' } },
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'intercompany' },
            selectionSet: {
              kind: 'SelectionSet',
              selections: [
                { kind: 'FragmentSpread', name: { kind: 'Name', value: 'OpenItemFields' } },
              ],
            },
          },
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'pairs' },
            selectionSet: {
              kind: 'SelectionSet',
              selections: [
                { kind: 'Field', name: { kind: 'Name', value: 'creditorEntityId' } },
                { kind: 'Field', name: { kind: 'Name', value: 'debtorEntityId' } },
                { kind: 'Field', name: { kind: 'Name', value: 'receivableCents' } },
                { kind: 'Field', name: { kind: 'Name', value: 'payableCents' } },
                { kind: 'Field', name: { kind: 'Name', value: 'differenceCents' } },
              ],
            },
          },
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'tieOuts' },
            selectionSet: {
              kind: 'SelectionSet',
              selections: [
                { kind: 'Field', name: { kind: 'Name', value: 'entityId' } },
                {
                  kind: 'Field',
                  name: { kind: 'Name', value: 'accounts' },
                  selectionSet: {
                    kind: 'SelectionSet',
                    selections: [
                      { kind: 'Field', name: { kind: 'Name', value: 'elementId' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'code' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'name' } },
                    ],
                  },
                },
                { kind: 'Field', name: { kind: 'Name', value: 'controlBalanceCents' } },
                { kind: 'Field', name: { kind: 'Name', value: 'openItemsCents' } },
                { kind: 'Field', name: { kind: 'Name', value: 'pendingCloseCents' } },
                { kind: 'Field', name: { kind: 'Name', value: 'differenceCents' } },
              ],
            },
          },
        ],
      },
    },
    {
      kind: 'FragmentDefinition',
      name: { kind: 'Name', value: 'AgingBucketsFields' },
      typeCondition: { kind: 'NamedType', name: { kind: 'Name', value: 'AgingBuckets' } },
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          { kind: 'Field', name: { kind: 'Name', value: 'currentCents' } },
          { kind: 'Field', name: { kind: 'Name', value: 'oneToThirtyCents' } },
          { kind: 'Field', name: { kind: 'Name', value: 'thirtyOneToSixtyCents' } },
          { kind: 'Field', name: { kind: 'Name', value: 'sixtyOneToNinetyCents' } },
          { kind: 'Field', name: { kind: 'Name', value: 'overNinetyCents' } },
          { kind: 'Field', name: { kind: 'Name', value: 'unappliedCreditCents' } },
          { kind: 'Field', name: { kind: 'Name', value: 'totalCents' } },
        ],
      },
    },
    {
      kind: 'FragmentDefinition',
      name: { kind: 'Name', value: 'OpenItemFields' },
      typeCondition: { kind: 'NamedType', name: { kind: 'Name', value: 'OpenItem' } },
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          { kind: 'Field', name: { kind: 'Name', value: 'eventId' } },
          { kind: 'Field', name: { kind: 'Name', value: 'entityId' } },
          { kind: 'Field', name: { kind: 'Name', value: 'agentId' } },
          { kind: 'Field', name: { kind: 'Name', value: 'occurredOn' } },
          { kind: 'Field', name: { kind: 'Name', value: 'documentNumber' } },
          { kind: 'Field', name: { kind: 'Name', value: 'description' } },
          { kind: 'Field', name: { kind: 'Name', value: 'originalCents' } },
          { kind: 'Field', name: { kind: 'Name', value: 'settledCents' } },
          { kind: 'Field', name: { kind: 'Name', value: 'openCents' } },
          { kind: 'Field', name: { kind: 'Name', value: 'currency' } },
          { kind: 'Field', name: { kind: 'Name', value: 'dueDate' } },
          { kind: 'Field', name: { kind: 'Name', value: 'dueDateBasis' } },
          { kind: 'Field', name: { kind: 'Name', value: 'daysPastDue' } },
          { kind: 'Field', name: { kind: 'Name', value: 'bucket' } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<AgedBalancesFieldsFragment, unknown>
export const AllocationOverrideFieldsFragmentDoc = {
  kind: 'Document',
  definitions: [
    {
      kind: 'FragmentDefinition',
      name: { kind: 'Name', value: 'AllocationOverrideFields' },
      typeCondition: {
        kind: 'NamedType',
        name: { kind: 'Name', value: 'AllocationOverrideRecord' },
      },
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          { kind: 'Field', name: { kind: 'Name', value: 'period' } },
          { kind: 'Field', name: { kind: 'Name', value: 'amount' } },
          { kind: 'Field', name: { kind: 'Name', value: 'percentage' } },
          { kind: 'Field', name: { kind: 'Name', value: 'basis' } },
          { kind: 'Field', name: { kind: 'Name', value: 'setBy' } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<AllocationOverrideFieldsFragment, unknown>
export const EventHandlerFieldsFragmentDoc = {
  kind: 'Document',
  definitions: [
    {
      kind: 'FragmentDefinition',
      name: { kind: 'Name', value: 'EventHandlerFields' },
      typeCondition: { kind: 'NamedType', name: { kind: 'Name', value: 'EventHandler' } },
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          { kind: 'Field', name: { kind: 'Name', value: 'id' } },
          { kind: 'Field', name: { kind: 'Name', value: 'name' } },
          { kind: 'Field', name: { kind: 'Name', value: 'description' } },
          { kind: 'Field', name: { kind: 'Name', value: 'eventType' } },
          { kind: 'Field', name: { kind: 'Name', value: 'eventCategory' } },
          { kind: 'Field', name: { kind: 'Name', value: 'matchSource' } },
          { kind: 'Field', name: { kind: 'Name', value: 'matchAgentType' } },
          { kind: 'Field', name: { kind: 'Name', value: 'matchResourceType' } },
          { kind: 'Field', name: { kind: 'Name', value: 'matchMetadataExpression' } },
          { kind: 'Field', name: { kind: 'Name', value: 'transactionTemplate' } },
          { kind: 'Field', name: { kind: 'Name', value: 'priority' } },
          { kind: 'Field', name: { kind: 'Name', value: 'isActive' } },
          { kind: 'Field', name: { kind: 'Name', value: 'origin' } },
          { kind: 'Field', name: { kind: 'Name', value: 'suggestedBy' } },
          { kind: 'Field', name: { kind: 'Name', value: 'confidence' } },
          { kind: 'Field', name: { kind: 'Name', value: 'approvedBy' } },
          { kind: 'Field', name: { kind: 'Name', value: 'approvedAt' } },
          { kind: 'Field', name: { kind: 'Name', value: 'awaitingApproval' } },
          { kind: 'Field', name: { kind: 'Name', value: 'createdAt' } },
          { kind: 'Field', name: { kind: 'Name', value: 'updatedAt' } },
          { kind: 'Field', name: { kind: 'Name', value: 'createdBy' } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<EventHandlerFieldsFragment, unknown>
export const GetInvestorAdjustedReportDocument = {
  kind: 'Document',
  definitions: [
    {
      kind: 'OperationDefinition',
      operation: 'query',
      name: { kind: 'Name', value: 'GetInvestorAdjustedReport' },
      variableDefinitions: [
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'reportId' } },
          type: {
            kind: 'NonNullType',
            type: { kind: 'NamedType', name: { kind: 'Name', value: 'String' } },
          },
        },
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'periodEnd' } },
          type: { kind: 'NamedType', name: { kind: 'Name', value: 'Date' } },
        },
      ],
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'adjustedReport' },
            arguments: [
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'reportId' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'reportId' } },
              },
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'periodEnd' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'periodEnd' } },
              },
            ],
            selectionSet: {
              kind: 'SelectionSet',
              selections: [
                { kind: 'Field', name: { kind: 'Name', value: 'reportId' } },
                { kind: 'Field', name: { kind: 'Name', value: 'entityId' } },
                { kind: 'Field', name: { kind: 'Name', value: 'periodEnd' } },
                { kind: 'Field', name: { kind: 'Name', value: 'scenarioId' } },
                { kind: 'Field', name: { kind: 'Name', value: 'adjustmentId' } },
                {
                  kind: 'Field',
                  name: { kind: 'Name', value: 'adjustments' },
                  selectionSet: {
                    kind: 'SelectionSet',
                    selections: [
                      { kind: 'Field', name: { kind: 'Name', value: 'id' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'element' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'amount' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'reason' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'category' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'periodStart' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'createdBy' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'createdAt' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'suggestedBy' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'supersedes' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'supersededBy' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'withdrawnAt' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'withdrawnBy' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'acceptedBy' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'acceptedAt' } },
                    ],
                  },
                },
                {
                  kind: 'Field',
                  name: { kind: 'Name', value: 'lines' },
                  selectionSet: {
                    kind: 'SelectionSet',
                    selections: [
                      { kind: 'Field', name: { kind: 'Name', value: 'element' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'name' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'kind' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'reported' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'adjustment' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'adjusted' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'factId' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'reportedFactId' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'adjustmentIds' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'weights' } },
                    ],
                  },
                },
                { kind: 'Field', name: { kind: 'Name', value: 'notApplied' } },
                {
                  kind: 'Field',
                  name: { kind: 'Name', value: 'metrics' },
                  selectionSet: {
                    kind: 'SelectionSet',
                    selections: [
                      { kind: 'Field', name: { kind: 'Name', value: 'element' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'name' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'reported' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'adjusted' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'factId' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'reportedFactId' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'formula' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'sourceFactIds' } },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  GetInvestorAdjustedReportQuery,
  GetInvestorAdjustedReportQueryVariables
>
export const GetInvestorCheckDispositionsDocument = {
  kind: 'Document',
  definitions: [
    {
      kind: 'OperationDefinition',
      operation: 'query',
      name: { kind: 'Name', value: 'GetInvestorCheckDispositions' },
      variableDefinitions: [
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'reportId' } },
          type: {
            kind: 'NonNullType',
            type: { kind: 'NamedType', name: { kind: 'Name', value: 'String' } },
          },
        },
      ],
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'checkDispositions' },
            arguments: [
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'reportId' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'reportId' } },
              },
            ],
            selectionSet: {
              kind: 'SelectionSet',
              selections: [
                { kind: 'Field', name: { kind: 'Name', value: 'reportId' } },
                { kind: 'Field', name: { kind: 'Name', value: 'entityId' } },
                { kind: 'Field', name: { kind: 'Name', value: 'dispositionId' } },
                { kind: 'Field', name: { kind: 'Name', value: 'failing' } },
                { kind: 'Field', name: { kind: 'Name', value: 'disposed' } },
                { kind: 'Field', name: { kind: 'Name', value: 'accepted' } },
                {
                  kind: 'Field',
                  name: { kind: 'Name', value: 'checks' },
                  selectionSet: {
                    kind: 'SelectionSet',
                    selections: [
                      { kind: 'Field', name: { kind: 'Name', value: 'total' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'calcGroup' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'section' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'message' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'tolerance' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'differences' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'holds' } },
                      {
                        kind: 'Field',
                        name: { kind: 'Name', value: 'disposition' },
                        selectionSet: {
                          kind: 'SelectionSet',
                          selections: [
                            { kind: 'Field', name: { kind: 'Name', value: 'id' } },
                            { kind: 'Field', name: { kind: 'Name', value: 'total' } },
                            { kind: 'Field', name: { kind: 'Name', value: 'calcGroup' } },
                            { kind: 'Field', name: { kind: 'Name', value: 'section' } },
                            { kind: 'Field', name: { kind: 'Name', value: 'differences' } },
                            { kind: 'Field', name: { kind: 'Name', value: 'category' } },
                            { kind: 'Field', name: { kind: 'Name', value: 'reason' } },
                            { kind: 'Field', name: { kind: 'Name', value: 'createdBy' } },
                            { kind: 'Field', name: { kind: 'Name', value: 'createdAt' } },
                            { kind: 'Field', name: { kind: 'Name', value: 'suggestedBy' } },
                            { kind: 'Field', name: { kind: 'Name', value: 'supersedes' } },
                            { kind: 'Field', name: { kind: 'Name', value: 'supersededBy' } },
                            { kind: 'Field', name: { kind: 'Name', value: 'withdrawnAt' } },
                            { kind: 'Field', name: { kind: 'Name', value: 'withdrawnBy' } },
                            { kind: 'Field', name: { kind: 'Name', value: 'acceptedBy' } },
                            { kind: 'Field', name: { kind: 'Name', value: 'acceptedAt' } },
                          ],
                        },
                      },
                    ],
                  },
                },
                {
                  kind: 'Field',
                  name: { kind: 'Name', value: 'dispositions' },
                  selectionSet: {
                    kind: 'SelectionSet',
                    selections: [
                      { kind: 'Field', name: { kind: 'Name', value: 'id' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'total' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'calcGroup' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'section' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'differences' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'category' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'reason' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'createdBy' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'createdAt' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'suggestedBy' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'supersedes' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'supersededBy' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'withdrawnAt' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'withdrawnBy' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'acceptedBy' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'acceptedAt' } },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  GetInvestorCheckDispositionsQuery,
  GetInvestorCheckDispositionsQueryVariables
>
export const ListInvestorFrameworksDocument = {
  kind: 'Document',
  definitions: [
    {
      kind: 'OperationDefinition',
      operation: 'query',
      name: { kind: 'Name', value: 'ListInvestorFrameworks' },
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'frameworks' },
            selectionSet: {
              kind: 'SelectionSet',
              selections: [
                {
                  kind: 'Field',
                  name: { kind: 'Name', value: 'frameworks' },
                  selectionSet: {
                    kind: 'SelectionSet',
                    selections: [
                      { kind: 'Field', name: { kind: 'Name', value: 'id' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'name' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'version' } },
                      {
                        kind: 'Field',
                        name: { kind: 'Name', value: 'statements' },
                        selectionSet: {
                          kind: 'SelectionSet',
                          selections: [
                            { kind: 'Field', name: { kind: 'Name', value: 'id' } },
                            { kind: 'Field', name: { kind: 'Name', value: 'name' } },
                            { kind: 'Field', name: { kind: 'Name', value: 'blockType' } },
                            { kind: 'Field', name: { kind: 'Name', value: 'elementCount' } },
                          ],
                        },
                      },
                      {
                        kind: 'Field',
                        name: { kind: 'Name', value: 'metricBlocks' },
                        selectionSet: {
                          kind: 'SelectionSet',
                          selections: [
                            { kind: 'Field', name: { kind: 'Name', value: 'id' } },
                            { kind: 'Field', name: { kind: 'Name', value: 'name' } },
                            { kind: 'Field', name: { kind: 'Name', value: 'blockType' } },
                            { kind: 'Field', name: { kind: 'Name', value: 'elementCount' } },
                          ],
                        },
                      },
                      { kind: 'Field', name: { kind: 'Name', value: 'lineCount' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'totalCount' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'mappingCount' } },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<ListInvestorFrameworksQuery, ListInvestorFrameworksQueryVariables>
export const GetInvestorHoldingsDocument = {
  kind: 'Document',
  definitions: [
    {
      kind: 'OperationDefinition',
      operation: 'query',
      name: { kind: 'Name', value: 'GetInvestorHoldings' },
      variableDefinitions: [
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'portfolioId' } },
          type: {
            kind: 'NonNullType',
            type: { kind: 'NamedType', name: { kind: 'Name', value: 'String' } },
          },
        },
      ],
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'holdings' },
            arguments: [
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'portfolioId' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'portfolioId' } },
              },
            ],
            selectionSet: {
              kind: 'SelectionSet',
              selections: [
                { kind: 'Field', name: { kind: 'Name', value: 'totalEntities' } },
                { kind: 'Field', name: { kind: 'Name', value: 'totalPositions' } },
                {
                  kind: 'Field',
                  name: { kind: 'Name', value: 'holdings' },
                  selectionSet: {
                    kind: 'SelectionSet',
                    selections: [
                      { kind: 'Field', name: { kind: 'Name', value: 'entityId' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'entityName' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'sourceGraphId' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'totalCostBasisDollars' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'totalCurrentValueDollars' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'positionCount' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'markedPositionCount' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'currentValueIsPartial' } },
                      {
                        kind: 'Field',
                        name: { kind: 'Name', value: 'securities' },
                        selectionSet: {
                          kind: 'SelectionSet',
                          selections: [
                            { kind: 'Field', name: { kind: 'Name', value: 'securityId' } },
                            { kind: 'Field', name: { kind: 'Name', value: 'securityName' } },
                            { kind: 'Field', name: { kind: 'Name', value: 'securityType' } },
                            { kind: 'Field', name: { kind: 'Name', value: 'quantity' } },
                            { kind: 'Field', name: { kind: 'Name', value: 'quantityType' } },
                            { kind: 'Field', name: { kind: 'Name', value: 'costBasisDollars' } },
                            { kind: 'Field', name: { kind: 'Name', value: 'currentValueDollars' } },
                          ],
                        },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<GetInvestorHoldingsQuery, GetInvestorHoldingsQueryVariables>
export const GetInvestorPortfolioBlockDocument = {
  kind: 'Document',
  definitions: [
    {
      kind: 'OperationDefinition',
      operation: 'query',
      name: { kind: 'Name', value: 'GetInvestorPortfolioBlock' },
      variableDefinitions: [
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'portfolioId' } },
          type: {
            kind: 'NonNullType',
            type: { kind: 'NamedType', name: { kind: 'Name', value: 'String' } },
          },
        },
      ],
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'portfolioBlock' },
            arguments: [
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'portfolioId' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'portfolioId' } },
              },
            ],
            selectionSet: {
              kind: 'SelectionSet',
              selections: [
                { kind: 'Field', name: { kind: 'Name', value: 'id' } },
                { kind: 'Field', name: { kind: 'Name', value: 'name' } },
                { kind: 'Field', name: { kind: 'Name', value: 'description' } },
                { kind: 'Field', name: { kind: 'Name', value: 'strategy' } },
                { kind: 'Field', name: { kind: 'Name', value: 'inceptionDate' } },
                { kind: 'Field', name: { kind: 'Name', value: 'baseCurrency' } },
                {
                  kind: 'Field',
                  name: { kind: 'Name', value: 'owner' },
                  selectionSet: {
                    kind: 'SelectionSet',
                    selections: [
                      { kind: 'Field', name: { kind: 'Name', value: 'id' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'name' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'sourceGraphId' } },
                    ],
                  },
                },
                {
                  kind: 'Field',
                  name: { kind: 'Name', value: 'positions' },
                  selectionSet: {
                    kind: 'SelectionSet',
                    selections: [
                      { kind: 'Field', name: { kind: 'Name', value: 'id' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'quantity' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'quantityType' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'costBasisDollars' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'currentValueDollars' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'valuationDate' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'valuationSource' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'acquisitionDate' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'status' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'notes' } },
                      {
                        kind: 'Field',
                        name: { kind: 'Name', value: 'security' },
                        selectionSet: {
                          kind: 'SelectionSet',
                          selections: [
                            { kind: 'Field', name: { kind: 'Name', value: 'id' } },
                            { kind: 'Field', name: { kind: 'Name', value: 'name' } },
                            { kind: 'Field', name: { kind: 'Name', value: 'securityType' } },
                            { kind: 'Field', name: { kind: 'Name', value: 'securitySubtype' } },
                            { kind: 'Field', name: { kind: 'Name', value: 'isActive' } },
                            { kind: 'Field', name: { kind: 'Name', value: 'sourceGraphId' } },
                            {
                              kind: 'Field',
                              name: { kind: 'Name', value: 'issuer' },
                              selectionSet: {
                                kind: 'SelectionSet',
                                selections: [
                                  { kind: 'Field', name: { kind: 'Name', value: 'id' } },
                                  { kind: 'Field', name: { kind: 'Name', value: 'name' } },
                                  { kind: 'Field', name: { kind: 'Name', value: 'sourceGraphId' } },
                                ],
                              },
                            },
                          ],
                        },
                      },
                    ],
                  },
                },
                { kind: 'Field', name: { kind: 'Name', value: 'totalCostBasisDollars' } },
                { kind: 'Field', name: { kind: 'Name', value: 'totalCurrentValueDollars' } },
                { kind: 'Field', name: { kind: 'Name', value: 'activePositionCount' } },
                { kind: 'Field', name: { kind: 'Name', value: 'markedPositionCount' } },
                { kind: 'Field', name: { kind: 'Name', value: 'currentValueIsPartial' } },
                { kind: 'Field', name: { kind: 'Name', value: 'createdAt' } },
                { kind: 'Field', name: { kind: 'Name', value: 'updatedAt' } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  GetInvestorPortfolioBlockQuery,
  GetInvestorPortfolioBlockQueryVariables
>
export const ListInvestorPortfoliosDocument = {
  kind: 'Document',
  definitions: [
    {
      kind: 'OperationDefinition',
      operation: 'query',
      name: { kind: 'Name', value: 'ListInvestorPortfolios' },
      variableDefinitions: [
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'limit' } },
          type: {
            kind: 'NonNullType',
            type: { kind: 'NamedType', name: { kind: 'Name', value: 'Int' } },
          },
          defaultValue: { kind: 'IntValue', value: '100' },
        },
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'offset' } },
          type: {
            kind: 'NonNullType',
            type: { kind: 'NamedType', name: { kind: 'Name', value: 'Int' } },
          },
          defaultValue: { kind: 'IntValue', value: '0' },
        },
      ],
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'portfolios' },
            arguments: [
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'limit' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'limit' } },
              },
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'offset' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'offset' } },
              },
            ],
            selectionSet: {
              kind: 'SelectionSet',
              selections: [
                {
                  kind: 'Field',
                  name: { kind: 'Name', value: 'portfolios' },
                  selectionSet: {
                    kind: 'SelectionSet',
                    selections: [
                      { kind: 'Field', name: { kind: 'Name', value: 'id' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'name' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'description' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'strategy' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'inceptionDate' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'baseCurrency' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'createdAt' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'updatedAt' } },
                    ],
                  },
                },
                {
                  kind: 'Field',
                  name: { kind: 'Name', value: 'pagination' },
                  selectionSet: {
                    kind: 'SelectionSet',
                    selections: [
                      { kind: 'Field', name: { kind: 'Name', value: 'total' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'limit' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'offset' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'hasMore' } },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<ListInvestorPortfoliosQuery, ListInvestorPortfoliosQueryVariables>
export const GetInvestorPositionDocument = {
  kind: 'Document',
  definitions: [
    {
      kind: 'OperationDefinition',
      operation: 'query',
      name: { kind: 'Name', value: 'GetInvestorPosition' },
      variableDefinitions: [
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'positionId' } },
          type: {
            kind: 'NonNullType',
            type: { kind: 'NamedType', name: { kind: 'Name', value: 'String' } },
          },
        },
      ],
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'position' },
            arguments: [
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'positionId' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'positionId' } },
              },
            ],
            selectionSet: {
              kind: 'SelectionSet',
              selections: [
                { kind: 'Field', name: { kind: 'Name', value: 'id' } },
                { kind: 'Field', name: { kind: 'Name', value: 'portfolioId' } },
                { kind: 'Field', name: { kind: 'Name', value: 'securityId' } },
                { kind: 'Field', name: { kind: 'Name', value: 'securityName' } },
                { kind: 'Field', name: { kind: 'Name', value: 'entityName' } },
                { kind: 'Field', name: { kind: 'Name', value: 'quantity' } },
                { kind: 'Field', name: { kind: 'Name', value: 'quantityType' } },
                { kind: 'Field', name: { kind: 'Name', value: 'costBasis' } },
                { kind: 'Field', name: { kind: 'Name', value: 'costBasisDollars' } },
                { kind: 'Field', name: { kind: 'Name', value: 'currency' } },
                { kind: 'Field', name: { kind: 'Name', value: 'currentValue' } },
                { kind: 'Field', name: { kind: 'Name', value: 'currentValueDollars' } },
                { kind: 'Field', name: { kind: 'Name', value: 'valuationDate' } },
                { kind: 'Field', name: { kind: 'Name', value: 'valuationSource' } },
                { kind: 'Field', name: { kind: 'Name', value: 'acquisitionDate' } },
                { kind: 'Field', name: { kind: 'Name', value: 'dispositionDate' } },
                { kind: 'Field', name: { kind: 'Name', value: 'status' } },
                { kind: 'Field', name: { kind: 'Name', value: 'notes' } },
                { kind: 'Field', name: { kind: 'Name', value: 'createdAt' } },
                { kind: 'Field', name: { kind: 'Name', value: 'updatedAt' } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<GetInvestorPositionQuery, GetInvestorPositionQueryVariables>
export const ListInvestorPositionsDocument = {
  kind: 'Document',
  definitions: [
    {
      kind: 'OperationDefinition',
      operation: 'query',
      name: { kind: 'Name', value: 'ListInvestorPositions' },
      variableDefinitions: [
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'portfolioId' } },
          type: { kind: 'NamedType', name: { kind: 'Name', value: 'String' } },
        },
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'securityId' } },
          type: { kind: 'NamedType', name: { kind: 'Name', value: 'String' } },
        },
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'status' } },
          type: { kind: 'NamedType', name: { kind: 'Name', value: 'String' } },
        },
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'limit' } },
          type: {
            kind: 'NonNullType',
            type: { kind: 'NamedType', name: { kind: 'Name', value: 'Int' } },
          },
          defaultValue: { kind: 'IntValue', value: '100' },
        },
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'offset' } },
          type: {
            kind: 'NonNullType',
            type: { kind: 'NamedType', name: { kind: 'Name', value: 'Int' } },
          },
          defaultValue: { kind: 'IntValue', value: '0' },
        },
      ],
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'positions' },
            arguments: [
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'portfolioId' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'portfolioId' } },
              },
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'securityId' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'securityId' } },
              },
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'status' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'status' } },
              },
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'limit' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'limit' } },
              },
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'offset' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'offset' } },
              },
            ],
            selectionSet: {
              kind: 'SelectionSet',
              selections: [
                {
                  kind: 'Field',
                  name: { kind: 'Name', value: 'positions' },
                  selectionSet: {
                    kind: 'SelectionSet',
                    selections: [
                      { kind: 'Field', name: { kind: 'Name', value: 'id' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'portfolioId' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'securityId' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'securityName' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'entityName' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'quantity' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'quantityType' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'costBasis' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'costBasisDollars' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'currency' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'currentValue' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'currentValueDollars' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'valuationDate' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'valuationSource' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'acquisitionDate' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'dispositionDate' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'status' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'notes' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'createdAt' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'updatedAt' } },
                    ],
                  },
                },
                {
                  kind: 'Field',
                  name: { kind: 'Name', value: 'pagination' },
                  selectionSet: {
                    kind: 'SelectionSet',
                    selections: [
                      { kind: 'Field', name: { kind: 'Name', value: 'total' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'limit' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'offset' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'hasMore' } },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<ListInvestorPositionsQuery, ListInvestorPositionsQueryVariables>
export const GetInvestorReportMappingDocument = {
  kind: 'Document',
  definitions: [
    {
      kind: 'OperationDefinition',
      operation: 'query',
      name: { kind: 'Name', value: 'GetInvestorReportMapping' },
      variableDefinitions: [
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'mappingId' } },
          type: {
            kind: 'NonNullType',
            type: { kind: 'NamedType', name: { kind: 'Name', value: 'String' } },
          },
        },
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'reportId' } },
          type: { kind: 'NamedType', name: { kind: 'Name', value: 'String' } },
        },
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'faceSections' } },
          type: {
            kind: 'ListType',
            type: {
              kind: 'NonNullType',
              type: { kind: 'NamedType', name: { kind: 'Name', value: 'String' } },
            },
          },
        },
      ],
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'reportMapping' },
            arguments: [
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'mappingId' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'mappingId' } },
              },
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'reportId' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'reportId' } },
              },
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'faceSections' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'faceSections' } },
              },
            ],
            selectionSet: {
              kind: 'SelectionSet',
              selections: [
                { kind: 'Field', name: { kind: 'Name', value: 'mappingId' } },
                { kind: 'Field', name: { kind: 'Name', value: 'entityId' } },
                { kind: 'Field', name: { kind: 'Name', value: 'targetTaxonomyId' } },
                { kind: 'Field', name: { kind: 'Name', value: 'version' } },
                { kind: 'Field', name: { kind: 'Name', value: 'status' } },
                { kind: 'Field', name: { kind: 'Name', value: 'suggestedBy' } },
                { kind: 'Field', name: { kind: 'Name', value: 'reviewedBy' } },
                { kind: 'Field', name: { kind: 'Name', value: 'reviewedAt' } },
                { kind: 'Field', name: { kind: 'Name', value: 'reviewNote' } },
                { kind: 'Field', name: { kind: 'Name', value: 'periods' } },
                {
                  kind: 'Field',
                  name: { kind: 'Name', value: 'rules' },
                  selectionSet: {
                    kind: 'SelectionSet',
                    selections: [
                      { kind: 'Field', name: { kind: 'Name', value: 'target' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'name' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'kind' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'values' } },
                      {
                        kind: 'Field',
                        name: { kind: 'Name', value: 'terms' },
                        selectionSet: {
                          kind: 'SelectionSet',
                          selections: [
                            { kind: 'Field', name: { kind: 'Name', value: 'element' } },
                            { kind: 'Field', name: { kind: 'Name', value: 'name' } },
                            { kind: 'Field', name: { kind: 'Name', value: 'weight' } },
                            { kind: 'Field', name: { kind: 'Name', value: 'values' } },
                          ],
                        },
                      },
                      { kind: 'Field', name: { kind: 'Name', value: 'absent' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'note' } },
                      {
                        kind: 'Field',
                        name: { kind: 'Name', value: 'remainder' },
                        selectionSet: {
                          kind: 'SelectionSet',
                          selections: [
                            { kind: 'Field', name: { kind: 'Name', value: 'reported' } },
                            { kind: 'Field', name: { kind: 'Name', value: 'of' } },
                          ],
                        },
                      },
                      {
                        kind: 'Field',
                        name: { kind: 'Name', value: 'computedFrom' },
                        selectionSet: {
                          kind: 'SelectionSet',
                          selections: [
                            { kind: 'Field', name: { kind: 'Name', value: 'element' } },
                            { kind: 'Field', name: { kind: 'Name', value: 'weight' } },
                          ],
                        },
                      },
                    ],
                  },
                },
                {
                  kind: 'Field',
                  name: { kind: 'Name', value: 'ties' },
                  selectionSet: {
                    kind: 'SelectionSet',
                    selections: [
                      { kind: 'Field', name: { kind: 'Name', value: 'target' } },
                      {
                        kind: 'Field',
                        name: { kind: 'Name', value: 'reported' },
                        selectionSet: {
                          kind: 'SelectionSet',
                          selections: [
                            { kind: 'Field', name: { kind: 'Name', value: 'element' } },
                            { kind: 'Field', name: { kind: 'Name', value: 'weight' } },
                          ],
                        },
                      },
                    ],
                  },
                },
                {
                  kind: 'Field',
                  name: { kind: 'Name', value: 'byPeriod' },
                  selectionSet: {
                    kind: 'SelectionSet',
                    selections: [
                      { kind: 'Field', name: { kind: 'Name', value: 'periodEnd' } },
                      {
                        kind: 'Field',
                        name: { kind: 'Name', value: 'checks' },
                        selectionSet: {
                          kind: 'SelectionSet',
                          selections: [
                            { kind: 'Field', name: { kind: 'Name', value: 'check' } },
                            { kind: 'Field', name: { kind: 'Name', value: 'ok' } },
                            { kind: 'Field', name: { kind: 'Name', value: 'detail' } },
                            { kind: 'Field', name: { kind: 'Name', value: 'exact' } },
                            { kind: 'Field', name: { kind: 'Name', value: 'difference' } },
                          ],
                        },
                      },
                      {
                        kind: 'Field',
                        name: { kind: 'Name', value: 'left' },
                        selectionSet: {
                          kind: 'SelectionSet',
                          selections: [
                            { kind: 'Field', name: { kind: 'Name', value: 'element' } },
                            { kind: 'Field', name: { kind: 'Name', value: 'name' } },
                            { kind: 'Field', name: { kind: 'Name', value: 'value' } },
                            { kind: 'Field', name: { kind: 'Name', value: 'isTotal' } },
                          ],
                        },
                      },
                    ],
                  },
                },
                { kind: 'Field', name: { kind: 'Name', value: 'problems' } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<GetInvestorReportMappingQuery, GetInvestorReportMappingQueryVariables>
export const ListInvestorReportMappingsDocument = {
  kind: 'Document',
  definitions: [
    {
      kind: 'OperationDefinition',
      operation: 'query',
      name: { kind: 'Name', value: 'ListInvestorReportMappings' },
      variableDefinitions: [
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'entityId' } },
          type: { kind: 'NamedType', name: { kind: 'Name', value: 'String' } },
        },
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'taxonomyId' } },
          type: { kind: 'NamedType', name: { kind: 'Name', value: 'String' } },
        },
      ],
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'reportMappings' },
            arguments: [
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'entityId' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'entityId' } },
              },
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'taxonomyId' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'taxonomyId' } },
              },
            ],
            selectionSet: {
              kind: 'SelectionSet',
              selections: [
                {
                  kind: 'Field',
                  name: { kind: 'Name', value: 'mappings' },
                  selectionSet: {
                    kind: 'SelectionSet',
                    selections: [
                      { kind: 'Field', name: { kind: 'Name', value: 'mappingId' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'entityId' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'entityName' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'targetTaxonomyId' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'version' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'status' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'reviewedBy' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'reviewedAt' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'ruleCount' } },
                      {
                        kind: 'Field',
                        name: { kind: 'Name', value: 'standardizedReports' },
                        selectionSet: {
                          kind: 'SelectionSet',
                          selections: [
                            { kind: 'Field', name: { kind: 'Name', value: 'reportId' } },
                            { kind: 'Field', name: { kind: 'Name', value: 'sourceReportId' } },
                            { kind: 'Field', name: { kind: 'Name', value: 'periodEnd' } },
                            { kind: 'Field', name: { kind: 'Name', value: 'mappingVersion' } },
                          ],
                        },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ListInvestorReportMappingsQuery,
  ListInvestorReportMappingsQueryVariables
>
export const ListInvestorSecuritiesDocument = {
  kind: 'Document',
  definitions: [
    {
      kind: 'OperationDefinition',
      operation: 'query',
      name: { kind: 'Name', value: 'ListInvestorSecurities' },
      variableDefinitions: [
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'entityId' } },
          type: { kind: 'NamedType', name: { kind: 'Name', value: 'String' } },
        },
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'securityType' } },
          type: { kind: 'NamedType', name: { kind: 'Name', value: 'String' } },
        },
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'isActive' } },
          type: { kind: 'NamedType', name: { kind: 'Name', value: 'Boolean' } },
        },
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'limit' } },
          type: {
            kind: 'NonNullType',
            type: { kind: 'NamedType', name: { kind: 'Name', value: 'Int' } },
          },
          defaultValue: { kind: 'IntValue', value: '100' },
        },
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'offset' } },
          type: {
            kind: 'NonNullType',
            type: { kind: 'NamedType', name: { kind: 'Name', value: 'Int' } },
          },
          defaultValue: { kind: 'IntValue', value: '0' },
        },
      ],
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'securities' },
            arguments: [
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'entityId' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'entityId' } },
              },
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'securityType' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'securityType' } },
              },
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'isActive' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'isActive' } },
              },
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'limit' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'limit' } },
              },
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'offset' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'offset' } },
              },
            ],
            selectionSet: {
              kind: 'SelectionSet',
              selections: [
                {
                  kind: 'Field',
                  name: { kind: 'Name', value: 'securities' },
                  selectionSet: {
                    kind: 'SelectionSet',
                    selections: [
                      { kind: 'Field', name: { kind: 'Name', value: 'id' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'entityId' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'entityName' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'sourceGraphId' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'name' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'securityType' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'securitySubtype' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'terms' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'isActive' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'authorizedShares' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'outstandingShares' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'createdAt' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'updatedAt' } },
                    ],
                  },
                },
                {
                  kind: 'Field',
                  name: { kind: 'Name', value: 'pagination' },
                  selectionSet: {
                    kind: 'SelectionSet',
                    selections: [
                      { kind: 'Field', name: { kind: 'Name', value: 'total' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'limit' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'offset' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'hasMore' } },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<ListInvestorSecuritiesQuery, ListInvestorSecuritiesQueryVariables>
export const GetInvestorSecurityDocument = {
  kind: 'Document',
  definitions: [
    {
      kind: 'OperationDefinition',
      operation: 'query',
      name: { kind: 'Name', value: 'GetInvestorSecurity' },
      variableDefinitions: [
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'securityId' } },
          type: {
            kind: 'NonNullType',
            type: { kind: 'NamedType', name: { kind: 'Name', value: 'String' } },
          },
        },
      ],
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'security' },
            arguments: [
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'securityId' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'securityId' } },
              },
            ],
            selectionSet: {
              kind: 'SelectionSet',
              selections: [
                { kind: 'Field', name: { kind: 'Name', value: 'id' } },
                { kind: 'Field', name: { kind: 'Name', value: 'entityId' } },
                { kind: 'Field', name: { kind: 'Name', value: 'entityName' } },
                { kind: 'Field', name: { kind: 'Name', value: 'sourceGraphId' } },
                { kind: 'Field', name: { kind: 'Name', value: 'name' } },
                { kind: 'Field', name: { kind: 'Name', value: 'securityType' } },
                { kind: 'Field', name: { kind: 'Name', value: 'securitySubtype' } },
                { kind: 'Field', name: { kind: 'Name', value: 'terms' } },
                { kind: 'Field', name: { kind: 'Name', value: 'isActive' } },
                { kind: 'Field', name: { kind: 'Name', value: 'authorizedShares' } },
                { kind: 'Field', name: { kind: 'Name', value: 'outstandingShares' } },
                { kind: 'Field', name: { kind: 'Name', value: 'createdAt' } },
                { kind: 'Field', name: { kind: 'Name', value: 'updatedAt' } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<GetInvestorSecurityQuery, GetInvestorSecurityQueryVariables>
export const GetInvestorStandardizationDocument = {
  kind: 'Document',
  definitions: [
    {
      kind: 'OperationDefinition',
      operation: 'query',
      name: { kind: 'Name', value: 'GetInvestorStandardization' },
      variableDefinitions: [
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'reportId' } },
          type: {
            kind: 'NonNullType',
            type: { kind: 'NamedType', name: { kind: 'Name', value: 'String' } },
          },
        },
      ],
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'standardization' },
            arguments: [
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'reportId' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'reportId' } },
              },
            ],
            selectionSet: {
              kind: 'SelectionSet',
              selections: [
                { kind: 'Field', name: { kind: 'Name', value: 'reportId' } },
                { kind: 'Field', name: { kind: 'Name', value: 'entityId' } },
                { kind: 'Field', name: { kind: 'Name', value: 'periodEnd' } },
                { kind: 'Field', name: { kind: 'Name', value: 'sourceReportId' } },
                { kind: 'Field', name: { kind: 'Name', value: 'sourceMissing' } },
                { kind: 'Field', name: { kind: 'Name', value: 'mappingId' } },
                { kind: 'Field', name: { kind: 'Name', value: 'mappingVersion' } },
                { kind: 'Field', name: { kind: 'Name', value: 'mappingStatus' } },
                { kind: 'Field', name: { kind: 'Name', value: 'targetTaxonomyId' } },
                { kind: 'Field', name: { kind: 'Name', value: 'targetVersion' } },
                {
                  kind: 'Field',
                  name: { kind: 'Name', value: 'checks' },
                  selectionSet: {
                    kind: 'SelectionSet',
                    selections: [
                      { kind: 'Field', name: { kind: 'Name', value: 'check' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'ok' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'detail' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'exact' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'difference' } },
                    ],
                  },
                },
                { kind: 'Field', name: { kind: 'Name', value: 'coverage' } },
                {
                  kind: 'Field',
                  name: { kind: 'Name', value: 'left' },
                  selectionSet: {
                    kind: 'SelectionSet',
                    selections: [
                      { kind: 'Field', name: { kind: 'Name', value: 'element' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'name' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'value' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'isTotal' } },
                    ],
                  },
                },
                { kind: 'Field', name: { kind: 'Name', value: 'problems' } },
                { kind: 'Field', name: { kind: 'Name', value: 'warnings' } },
                {
                  kind: 'Field',
                  name: { kind: 'Name', value: 'earlierPeriods' },
                  selectionSet: {
                    kind: 'SelectionSet',
                    selections: [
                      { kind: 'Field', name: { kind: 'Name', value: 'periodStart' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'periodEnd' } },
                      {
                        kind: 'Field',
                        name: { kind: 'Name', value: 'checks' },
                        selectionSet: {
                          kind: 'SelectionSet',
                          selections: [
                            { kind: 'Field', name: { kind: 'Name', value: 'check' } },
                            { kind: 'Field', name: { kind: 'Name', value: 'ok' } },
                            { kind: 'Field', name: { kind: 'Name', value: 'detail' } },
                            { kind: 'Field', name: { kind: 'Name', value: 'exact' } },
                            { kind: 'Field', name: { kind: 'Name', value: 'difference' } },
                          ],
                        },
                      },
                      { kind: 'Field', name: { kind: 'Name', value: 'problems' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'warnings' } },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  GetInvestorStandardizationQuery,
  GetInvestorStandardizationQueryVariables
>
export const GetLedgerAccountRegisterDocument = {
  kind: 'Document',
  definitions: [
    {
      kind: 'OperationDefinition',
      operation: 'query',
      name: { kind: 'Name', value: 'GetLedgerAccountRegister' },
      variableDefinitions: [
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'accountId' } },
          type: {
            kind: 'NonNullType',
            type: { kind: 'NamedType', name: { kind: 'Name', value: 'String' } },
          },
        },
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'startDate' } },
          type: { kind: 'NamedType', name: { kind: 'Name', value: 'Date' } },
        },
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'endDate' } },
          type: { kind: 'NamedType', name: { kind: 'Name', value: 'Date' } },
        },
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'entityId' } },
          type: { kind: 'NamedType', name: { kind: 'Name', value: 'String' } },
        },
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'dimensionType' } },
          type: { kind: 'NamedType', name: { kind: 'Name', value: 'String' } },
        },
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'dimensionMemberId' } },
          type: { kind: 'NamedType', name: { kind: 'Name', value: 'String' } },
        },
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'flowElementId' } },
          type: { kind: 'NamedType', name: { kind: 'Name', value: 'String' } },
        },
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'includeDrafts' } },
          type: {
            kind: 'NonNullType',
            type: { kind: 'NamedType', name: { kind: 'Name', value: 'Boolean' } },
          },
          defaultValue: { kind: 'BooleanValue', value: false },
        },
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'after' } },
          type: { kind: 'NamedType', name: { kind: 'Name', value: 'String' } },
        },
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'limit' } },
          type: { kind: 'NamedType', name: { kind: 'Name', value: 'Int' } },
        },
      ],
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'accountRegister' },
            arguments: [
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'accountId' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'accountId' } },
              },
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'startDate' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'startDate' } },
              },
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'endDate' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'endDate' } },
              },
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'entityId' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'entityId' } },
              },
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'dimensionType' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'dimensionType' } },
              },
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'dimensionMemberId' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'dimensionMemberId' } },
              },
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'flowElementId' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'flowElementId' } },
              },
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'includeDrafts' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'includeDrafts' } },
              },
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'after' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'after' } },
              },
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'limit' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'limit' } },
              },
            ],
            selectionSet: {
              kind: 'SelectionSet',
              selections: [
                {
                  kind: 'Field',
                  name: { kind: 'Name', value: 'account' },
                  selectionSet: {
                    kind: 'SelectionSet',
                    selections: [
                      { kind: 'Field', name: { kind: 'Name', value: 'id' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'code' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'name' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'balanceType' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'trait' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'temporary' } },
                    ],
                  },
                },
                { kind: 'Field', name: { kind: 'Name', value: 'entityId' } },
                { kind: 'Field', name: { kind: 'Name', value: 'startDate' } },
                { kind: 'Field', name: { kind: 'Name', value: 'endDate' } },
                { kind: 'Field', name: { kind: 'Name', value: 'openingFrom' } },
                { kind: 'Field', name: { kind: 'Name', value: 'openingBalance' } },
                { kind: 'Field', name: { kind: 'Name', value: 'totalDebits' } },
                { kind: 'Field', name: { kind: 'Name', value: 'totalCredits' } },
                { kind: 'Field', name: { kind: 'Name', value: 'closingBalance' } },
                { kind: 'Field', name: { kind: 'Name', value: 'lineCount' } },
                { kind: 'Field', name: { kind: 'Name', value: 'pageOpeningBalance' } },
                { kind: 'Field', name: { kind: 'Name', value: 'nextCursor' } },
                { kind: 'Field', name: { kind: 'Name', value: 'sliced' } },
                { kind: 'Field', name: { kind: 'Name', value: 'draftsTruncated' } },
                {
                  kind: 'Field',
                  name: { kind: 'Name', value: 'lines' },
                  selectionSet: {
                    kind: 'SelectionSet',
                    selections: [
                      {
                        kind: 'FragmentSpread',
                        name: { kind: 'Name', value: 'RegisterLineFields' },
                      },
                    ],
                  },
                },
                {
                  kind: 'Field',
                  name: { kind: 'Name', value: 'drafts' },
                  selectionSet: {
                    kind: 'SelectionSet',
                    selections: [
                      {
                        kind: 'FragmentSpread',
                        name: { kind: 'Name', value: 'RegisterLineFields' },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: 'FragmentDefinition',
      name: { kind: 'Name', value: 'RegisterLineFields' },
      typeCondition: { kind: 'NamedType', name: { kind: 'Name', value: 'RegisterLine' } },
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          { kind: 'Field', name: { kind: 'Name', value: 'lineId' } },
          { kind: 'Field', name: { kind: 'Name', value: 'entryId' } },
          { kind: 'Field', name: { kind: 'Name', value: 'entryNumber' } },
          { kind: 'Field', name: { kind: 'Name', value: 'postingDate' } },
          { kind: 'Field', name: { kind: 'Name', value: 'entryType' } },
          { kind: 'Field', name: { kind: 'Name', value: 'provenance' } },
          { kind: 'Field', name: { kind: 'Name', value: 'status' } },
          { kind: 'Field', name: { kind: 'Name', value: 'memo' } },
          { kind: 'Field', name: { kind: 'Name', value: 'description' } },
          { kind: 'Field', name: { kind: 'Name', value: 'debit' } },
          { kind: 'Field', name: { kind: 'Name', value: 'credit' } },
          { kind: 'Field', name: { kind: 'Name', value: 'balance' } },
          { kind: 'Field', name: { kind: 'Name', value: 'triggeredByEventId' } },
          { kind: 'Field', name: { kind: 'Name', value: 'triggeredByEventType' } },
          { kind: 'Field', name: { kind: 'Name', value: 'reversalOf' } },
          { kind: 'Field', name: { kind: 'Name', value: 'reversedBy' } },
          { kind: 'Field', name: { kind: 'Name', value: 'agentId' } },
          { kind: 'Field', name: { kind: 'Name', value: 'agentName' } },
          { kind: 'Field', name: { kind: 'Name', value: 'flowElementId' } },
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'dimensions' },
            selectionSet: {
              kind: 'SelectionSet',
              selections: [
                { kind: 'Field', name: { kind: 'Name', value: 'id' } },
                { kind: 'Field', name: { kind: 'Name', value: 'dimensionType' } },
                { kind: 'Field', name: { kind: 'Name', value: 'name' } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<GetLedgerAccountRegisterQuery, GetLedgerAccountRegisterQueryVariables>
export const GetLedgerAccountRollupsDocument = {
  kind: 'Document',
  definitions: [
    {
      kind: 'OperationDefinition',
      operation: 'query',
      name: { kind: 'Name', value: 'GetLedgerAccountRollups' },
      variableDefinitions: [
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'mappingId' } },
          type: { kind: 'NamedType', name: { kind: 'Name', value: 'String' } },
        },
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'startDate' } },
          type: { kind: 'NamedType', name: { kind: 'Name', value: 'Date' } },
        },
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'endDate' } },
          type: { kind: 'NamedType', name: { kind: 'Name', value: 'Date' } },
        },
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'entityId' } },
          type: { kind: 'NamedType', name: { kind: 'Name', value: 'String' } },
        },
      ],
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'accountRollups' },
            arguments: [
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'mappingId' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'mappingId' } },
              },
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'startDate' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'startDate' } },
              },
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'endDate' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'endDate' } },
              },
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'entityId' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'entityId' } },
              },
            ],
            selectionSet: {
              kind: 'SelectionSet',
              selections: [
                { kind: 'Field', name: { kind: 'Name', value: 'mappingId' } },
                { kind: 'Field', name: { kind: 'Name', value: 'mappingName' } },
                { kind: 'Field', name: { kind: 'Name', value: 'totalMapped' } },
                { kind: 'Field', name: { kind: 'Name', value: 'totalUnmapped' } },
                {
                  kind: 'Field',
                  name: { kind: 'Name', value: 'groups' },
                  selectionSet: {
                    kind: 'SelectionSet',
                    selections: [
                      { kind: 'Field', name: { kind: 'Name', value: 'reportingElementId' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'reportingName' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'reportingQname' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'trait' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'balanceType' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'total' } },
                      {
                        kind: 'Field',
                        name: { kind: 'Name', value: 'accounts' },
                        selectionSet: {
                          kind: 'SelectionSet',
                          selections: [
                            { kind: 'Field', name: { kind: 'Name', value: 'elementId' } },
                            { kind: 'Field', name: { kind: 'Name', value: 'accountName' } },
                            { kind: 'Field', name: { kind: 'Name', value: 'accountCode' } },
                            { kind: 'Field', name: { kind: 'Name', value: 'totalDebits' } },
                            { kind: 'Field', name: { kind: 'Name', value: 'totalCredits' } },
                            { kind: 'Field', name: { kind: 'Name', value: 'netBalance' } },
                          ],
                        },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<GetLedgerAccountRollupsQuery, GetLedgerAccountRollupsQueryVariables>
export const GetLedgerAccountTreeDocument = {
  kind: 'Document',
  definitions: [
    {
      kind: 'OperationDefinition',
      operation: 'query',
      name: { kind: 'Name', value: 'GetLedgerAccountTree' },
      variableDefinitions: [
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'entityId' } },
          type: { kind: 'NamedType', name: { kind: 'Name', value: 'String' } },
        },
      ],
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'accountTree' },
            arguments: [
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'entityId' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'entityId' } },
              },
            ],
            selectionSet: {
              kind: 'SelectionSet',
              selections: [
                { kind: 'Field', name: { kind: 'Name', value: 'totalAccounts' } },
                {
                  kind: 'Field',
                  name: { kind: 'Name', value: 'roots' },
                  selectionSet: {
                    kind: 'SelectionSet',
                    selections: [
                      { kind: 'Field', name: { kind: 'Name', value: 'id' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'code' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'name' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'trait' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'accountType' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'balanceType' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'depth' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'isActive' } },
                      {
                        kind: 'Field',
                        name: { kind: 'Name', value: 'children' },
                        selectionSet: {
                          kind: 'SelectionSet',
                          selections: [
                            { kind: 'Field', name: { kind: 'Name', value: 'id' } },
                            { kind: 'Field', name: { kind: 'Name', value: 'code' } },
                            { kind: 'Field', name: { kind: 'Name', value: 'name' } },
                            { kind: 'Field', name: { kind: 'Name', value: 'trait' } },
                            { kind: 'Field', name: { kind: 'Name', value: 'accountType' } },
                            { kind: 'Field', name: { kind: 'Name', value: 'balanceType' } },
                            { kind: 'Field', name: { kind: 'Name', value: 'depth' } },
                            { kind: 'Field', name: { kind: 'Name', value: 'isActive' } },
                            {
                              kind: 'Field',
                              name: { kind: 'Name', value: 'children' },
                              selectionSet: {
                                kind: 'SelectionSet',
                                selections: [
                                  { kind: 'Field', name: { kind: 'Name', value: 'id' } },
                                  { kind: 'Field', name: { kind: 'Name', value: 'code' } },
                                  { kind: 'Field', name: { kind: 'Name', value: 'name' } },
                                  { kind: 'Field', name: { kind: 'Name', value: 'trait' } },
                                  { kind: 'Field', name: { kind: 'Name', value: 'accountType' } },
                                  { kind: 'Field', name: { kind: 'Name', value: 'balanceType' } },
                                  { kind: 'Field', name: { kind: 'Name', value: 'depth' } },
                                  { kind: 'Field', name: { kind: 'Name', value: 'isActive' } },
                                  {
                                    kind: 'Field',
                                    name: { kind: 'Name', value: 'children' },
                                    selectionSet: {
                                      kind: 'SelectionSet',
                                      selections: [
                                        { kind: 'Field', name: { kind: 'Name', value: 'id' } },
                                        { kind: 'Field', name: { kind: 'Name', value: 'code' } },
                                        { kind: 'Field', name: { kind: 'Name', value: 'name' } },
                                        { kind: 'Field', name: { kind: 'Name', value: 'trait' } },
                                        {
                                          kind: 'Field',
                                          name: { kind: 'Name', value: 'accountType' },
                                        },
                                        {
                                          kind: 'Field',
                                          name: { kind: 'Name', value: 'balanceType' },
                                        },
                                        { kind: 'Field', name: { kind: 'Name', value: 'depth' } },
                                        {
                                          kind: 'Field',
                                          name: { kind: 'Name', value: 'isActive' },
                                        },
                                      ],
                                    },
                                  },
                                ],
                              },
                            },
                          ],
                        },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<GetLedgerAccountTreeQuery, GetLedgerAccountTreeQueryVariables>
export const ListLedgerAccountsDocument = {
  kind: 'Document',
  definitions: [
    {
      kind: 'OperationDefinition',
      operation: 'query',
      name: { kind: 'Name', value: 'ListLedgerAccounts' },
      variableDefinitions: [
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'classification' } },
          type: { kind: 'NamedType', name: { kind: 'Name', value: 'String' } },
        },
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'isActive' } },
          type: { kind: 'NamedType', name: { kind: 'Name', value: 'Boolean' } },
        },
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'limit' } },
          type: {
            kind: 'NonNullType',
            type: { kind: 'NamedType', name: { kind: 'Name', value: 'Int' } },
          },
          defaultValue: { kind: 'IntValue', value: '100' },
        },
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'offset' } },
          type: {
            kind: 'NonNullType',
            type: { kind: 'NamedType', name: { kind: 'Name', value: 'Int' } },
          },
          defaultValue: { kind: 'IntValue', value: '0' },
        },
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'entityId' } },
          type: { kind: 'NamedType', name: { kind: 'Name', value: 'String' } },
        },
      ],
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'accounts' },
            arguments: [
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'classification' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'classification' } },
              },
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'isActive' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'isActive' } },
              },
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'limit' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'limit' } },
              },
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'offset' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'offset' } },
              },
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'entityId' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'entityId' } },
              },
            ],
            selectionSet: {
              kind: 'SelectionSet',
              selections: [
                {
                  kind: 'Field',
                  name: { kind: 'Name', value: 'accounts' },
                  selectionSet: {
                    kind: 'SelectionSet',
                    selections: [
                      { kind: 'Field', name: { kind: 'Name', value: 'id' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'code' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'name' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'description' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'subClassification' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'balanceType' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'parentId' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'depth' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'currency' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'isActive' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'isPlaceholder' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'accountType' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'externalId' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'externalSource' } },
                    ],
                  },
                },
                {
                  kind: 'Field',
                  name: { kind: 'Name', value: 'pagination' },
                  selectionSet: {
                    kind: 'SelectionSet',
                    selections: [
                      { kind: 'Field', name: { kind: 'Name', value: 'total' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'limit' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'offset' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'hasMore' } },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<ListLedgerAccountsQuery, ListLedgerAccountsQueryVariables>
export const AgedReceivablesDocument = {
  kind: 'Document',
  definitions: [
    {
      kind: 'OperationDefinition',
      operation: 'query',
      name: { kind: 'Name', value: 'AgedReceivables' },
      variableDefinitions: [
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'asOf' } },
          type: { kind: 'NamedType', name: { kind: 'Name', value: 'Date' } },
        },
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'entityId' } },
          type: { kind: 'NamedType', name: { kind: 'Name', value: 'String' } },
        },
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'scope' } },
          type: {
            kind: 'NonNullType',
            type: { kind: 'NamedType', name: { kind: 'Name', value: 'String' } },
          },
          defaultValue: { kind: 'StringValue', value: 'entity', block: false },
        },
      ],
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'agedReceivables' },
            arguments: [
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'asOf' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'asOf' } },
              },
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'entityId' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'entityId' } },
              },
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'scope' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'scope' } },
              },
            ],
            selectionSet: {
              kind: 'SelectionSet',
              selections: [
                { kind: 'FragmentSpread', name: { kind: 'Name', value: 'AgedBalancesFields' } },
              ],
            },
          },
        ],
      },
    },
    {
      kind: 'FragmentDefinition',
      name: { kind: 'Name', value: 'AgingBucketsFields' },
      typeCondition: { kind: 'NamedType', name: { kind: 'Name', value: 'AgingBuckets' } },
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          { kind: 'Field', name: { kind: 'Name', value: 'currentCents' } },
          { kind: 'Field', name: { kind: 'Name', value: 'oneToThirtyCents' } },
          { kind: 'Field', name: { kind: 'Name', value: 'thirtyOneToSixtyCents' } },
          { kind: 'Field', name: { kind: 'Name', value: 'sixtyOneToNinetyCents' } },
          { kind: 'Field', name: { kind: 'Name', value: 'overNinetyCents' } },
          { kind: 'Field', name: { kind: 'Name', value: 'unappliedCreditCents' } },
          { kind: 'Field', name: { kind: 'Name', value: 'totalCents' } },
        ],
      },
    },
    {
      kind: 'FragmentDefinition',
      name: { kind: 'Name', value: 'OpenItemFields' },
      typeCondition: { kind: 'NamedType', name: { kind: 'Name', value: 'OpenItem' } },
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          { kind: 'Field', name: { kind: 'Name', value: 'eventId' } },
          { kind: 'Field', name: { kind: 'Name', value: 'entityId' } },
          { kind: 'Field', name: { kind: 'Name', value: 'agentId' } },
          { kind: 'Field', name: { kind: 'Name', value: 'occurredOn' } },
          { kind: 'Field', name: { kind: 'Name', value: 'documentNumber' } },
          { kind: 'Field', name: { kind: 'Name', value: 'description' } },
          { kind: 'Field', name: { kind: 'Name', value: 'originalCents' } },
          { kind: 'Field', name: { kind: 'Name', value: 'settledCents' } },
          { kind: 'Field', name: { kind: 'Name', value: 'openCents' } },
          { kind: 'Field', name: { kind: 'Name', value: 'currency' } },
          { kind: 'Field', name: { kind: 'Name', value: 'dueDate' } },
          { kind: 'Field', name: { kind: 'Name', value: 'dueDateBasis' } },
          { kind: 'Field', name: { kind: 'Name', value: 'daysPastDue' } },
          { kind: 'Field', name: { kind: 'Name', value: 'bucket' } },
        ],
      },
    },
    {
      kind: 'FragmentDefinition',
      name: { kind: 'Name', value: 'AgedBalancesFields' },
      typeCondition: { kind: 'NamedType', name: { kind: 'Name', value: 'AgedBalances' } },
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          { kind: 'Field', name: { kind: 'Name', value: 'kind' } },
          { kind: 'Field', name: { kind: 'Name', value: 'asOf' } },
          { kind: 'Field', name: { kind: 'Name', value: 'scope' } },
          { kind: 'Field', name: { kind: 'Name', value: 'entityId' } },
          { kind: 'Field', name: { kind: 'Name', value: 'memberEntityIds' } },
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'buckets' },
            selectionSet: {
              kind: 'SelectionSet',
              selections: [
                { kind: 'FragmentSpread', name: { kind: 'Name', value: 'AgingBucketsFields' } },
              ],
            },
          },
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'agents' },
            selectionSet: {
              kind: 'SelectionSet',
              selections: [
                { kind: 'Field', name: { kind: 'Name', value: 'agentId' } },
                { kind: 'Field', name: { kind: 'Name', value: 'agentName' } },
                { kind: 'Field', name: { kind: 'Name', value: 'openItemCount' } },
                { kind: 'Field', name: { kind: 'Name', value: 'oldestDueDate' } },
                {
                  kind: 'Field',
                  name: { kind: 'Name', value: 'buckets' },
                  selectionSet: {
                    kind: 'SelectionSet',
                    selections: [
                      {
                        kind: 'FragmentSpread',
                        name: { kind: 'Name', value: 'AgingBucketsFields' },
                      },
                    ],
                  },
                },
              ],
            },
          },
          { kind: 'Field', name: { kind: 'Name', value: 'defaultedDueDateCount' } },
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'intercompany' },
            selectionSet: {
              kind: 'SelectionSet',
              selections: [
                { kind: 'FragmentSpread', name: { kind: 'Name', value: 'OpenItemFields' } },
              ],
            },
          },
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'pairs' },
            selectionSet: {
              kind: 'SelectionSet',
              selections: [
                { kind: 'Field', name: { kind: 'Name', value: 'creditorEntityId' } },
                { kind: 'Field', name: { kind: 'Name', value: 'debtorEntityId' } },
                { kind: 'Field', name: { kind: 'Name', value: 'receivableCents' } },
                { kind: 'Field', name: { kind: 'Name', value: 'payableCents' } },
                { kind: 'Field', name: { kind: 'Name', value: 'differenceCents' } },
              ],
            },
          },
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'tieOuts' },
            selectionSet: {
              kind: 'SelectionSet',
              selections: [
                { kind: 'Field', name: { kind: 'Name', value: 'entityId' } },
                {
                  kind: 'Field',
                  name: { kind: 'Name', value: 'accounts' },
                  selectionSet: {
                    kind: 'SelectionSet',
                    selections: [
                      { kind: 'Field', name: { kind: 'Name', value: 'elementId' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'code' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'name' } },
                    ],
                  },
                },
                { kind: 'Field', name: { kind: 'Name', value: 'controlBalanceCents' } },
                { kind: 'Field', name: { kind: 'Name', value: 'openItemsCents' } },
                { kind: 'Field', name: { kind: 'Name', value: 'pendingCloseCents' } },
                { kind: 'Field', name: { kind: 'Name', value: 'differenceCents' } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<AgedReceivablesQuery, AgedReceivablesQueryVariables>
export const AgedPayablesDocument = {
  kind: 'Document',
  definitions: [
    {
      kind: 'OperationDefinition',
      operation: 'query',
      name: { kind: 'Name', value: 'AgedPayables' },
      variableDefinitions: [
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'asOf' } },
          type: { kind: 'NamedType', name: { kind: 'Name', value: 'Date' } },
        },
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'entityId' } },
          type: { kind: 'NamedType', name: { kind: 'Name', value: 'String' } },
        },
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'scope' } },
          type: {
            kind: 'NonNullType',
            type: { kind: 'NamedType', name: { kind: 'Name', value: 'String' } },
          },
          defaultValue: { kind: 'StringValue', value: 'entity', block: false },
        },
      ],
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'agedPayables' },
            arguments: [
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'asOf' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'asOf' } },
              },
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'entityId' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'entityId' } },
              },
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'scope' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'scope' } },
              },
            ],
            selectionSet: {
              kind: 'SelectionSet',
              selections: [
                { kind: 'FragmentSpread', name: { kind: 'Name', value: 'AgedBalancesFields' } },
              ],
            },
          },
        ],
      },
    },
    {
      kind: 'FragmentDefinition',
      name: { kind: 'Name', value: 'AgingBucketsFields' },
      typeCondition: { kind: 'NamedType', name: { kind: 'Name', value: 'AgingBuckets' } },
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          { kind: 'Field', name: { kind: 'Name', value: 'currentCents' } },
          { kind: 'Field', name: { kind: 'Name', value: 'oneToThirtyCents' } },
          { kind: 'Field', name: { kind: 'Name', value: 'thirtyOneToSixtyCents' } },
          { kind: 'Field', name: { kind: 'Name', value: 'sixtyOneToNinetyCents' } },
          { kind: 'Field', name: { kind: 'Name', value: 'overNinetyCents' } },
          { kind: 'Field', name: { kind: 'Name', value: 'unappliedCreditCents' } },
          { kind: 'Field', name: { kind: 'Name', value: 'totalCents' } },
        ],
      },
    },
    {
      kind: 'FragmentDefinition',
      name: { kind: 'Name', value: 'OpenItemFields' },
      typeCondition: { kind: 'NamedType', name: { kind: 'Name', value: 'OpenItem' } },
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          { kind: 'Field', name: { kind: 'Name', value: 'eventId' } },
          { kind: 'Field', name: { kind: 'Name', value: 'entityId' } },
          { kind: 'Field', name: { kind: 'Name', value: 'agentId' } },
          { kind: 'Field', name: { kind: 'Name', value: 'occurredOn' } },
          { kind: 'Field', name: { kind: 'Name', value: 'documentNumber' } },
          { kind: 'Field', name: { kind: 'Name', value: 'description' } },
          { kind: 'Field', name: { kind: 'Name', value: 'originalCents' } },
          { kind: 'Field', name: { kind: 'Name', value: 'settledCents' } },
          { kind: 'Field', name: { kind: 'Name', value: 'openCents' } },
          { kind: 'Field', name: { kind: 'Name', value: 'currency' } },
          { kind: 'Field', name: { kind: 'Name', value: 'dueDate' } },
          { kind: 'Field', name: { kind: 'Name', value: 'dueDateBasis' } },
          { kind: 'Field', name: { kind: 'Name', value: 'daysPastDue' } },
          { kind: 'Field', name: { kind: 'Name', value: 'bucket' } },
        ],
      },
    },
    {
      kind: 'FragmentDefinition',
      name: { kind: 'Name', value: 'AgedBalancesFields' },
      typeCondition: { kind: 'NamedType', name: { kind: 'Name', value: 'AgedBalances' } },
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          { kind: 'Field', name: { kind: 'Name', value: 'kind' } },
          { kind: 'Field', name: { kind: 'Name', value: 'asOf' } },
          { kind: 'Field', name: { kind: 'Name', value: 'scope' } },
          { kind: 'Field', name: { kind: 'Name', value: 'entityId' } },
          { kind: 'Field', name: { kind: 'Name', value: 'memberEntityIds' } },
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'buckets' },
            selectionSet: {
              kind: 'SelectionSet',
              selections: [
                { kind: 'FragmentSpread', name: { kind: 'Name', value: 'AgingBucketsFields' } },
              ],
            },
          },
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'agents' },
            selectionSet: {
              kind: 'SelectionSet',
              selections: [
                { kind: 'Field', name: { kind: 'Name', value: 'agentId' } },
                { kind: 'Field', name: { kind: 'Name', value: 'agentName' } },
                { kind: 'Field', name: { kind: 'Name', value: 'openItemCount' } },
                { kind: 'Field', name: { kind: 'Name', value: 'oldestDueDate' } },
                {
                  kind: 'Field',
                  name: { kind: 'Name', value: 'buckets' },
                  selectionSet: {
                    kind: 'SelectionSet',
                    selections: [
                      {
                        kind: 'FragmentSpread',
                        name: { kind: 'Name', value: 'AgingBucketsFields' },
                      },
                    ],
                  },
                },
              ],
            },
          },
          { kind: 'Field', name: { kind: 'Name', value: 'defaultedDueDateCount' } },
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'intercompany' },
            selectionSet: {
              kind: 'SelectionSet',
              selections: [
                { kind: 'FragmentSpread', name: { kind: 'Name', value: 'OpenItemFields' } },
              ],
            },
          },
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'pairs' },
            selectionSet: {
              kind: 'SelectionSet',
              selections: [
                { kind: 'Field', name: { kind: 'Name', value: 'creditorEntityId' } },
                { kind: 'Field', name: { kind: 'Name', value: 'debtorEntityId' } },
                { kind: 'Field', name: { kind: 'Name', value: 'receivableCents' } },
                { kind: 'Field', name: { kind: 'Name', value: 'payableCents' } },
                { kind: 'Field', name: { kind: 'Name', value: 'differenceCents' } },
              ],
            },
          },
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'tieOuts' },
            selectionSet: {
              kind: 'SelectionSet',
              selections: [
                { kind: 'Field', name: { kind: 'Name', value: 'entityId' } },
                {
                  kind: 'Field',
                  name: { kind: 'Name', value: 'accounts' },
                  selectionSet: {
                    kind: 'SelectionSet',
                    selections: [
                      { kind: 'Field', name: { kind: 'Name', value: 'elementId' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'code' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'name' } },
                    ],
                  },
                },
                { kind: 'Field', name: { kind: 'Name', value: 'controlBalanceCents' } },
                { kind: 'Field', name: { kind: 'Name', value: 'openItemsCents' } },
                { kind: 'Field', name: { kind: 'Name', value: 'pendingCloseCents' } },
                { kind: 'Field', name: { kind: 'Name', value: 'differenceCents' } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<AgedPayablesQuery, AgedPayablesQueryVariables>
export const OpenItemsForAgentDocument = {
  kind: 'Document',
  definitions: [
    {
      kind: 'OperationDefinition',
      operation: 'query',
      name: { kind: 'Name', value: 'OpenItemsForAgent' },
      variableDefinitions: [
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'agentId' } },
          type: {
            kind: 'NonNullType',
            type: { kind: 'NamedType', name: { kind: 'Name', value: 'String' } },
          },
        },
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'kind' } },
          type: {
            kind: 'NonNullType',
            type: { kind: 'NamedType', name: { kind: 'Name', value: 'String' } },
          },
        },
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'asOf' } },
          type: { kind: 'NamedType', name: { kind: 'Name', value: 'Date' } },
        },
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'entityId' } },
          type: { kind: 'NamedType', name: { kind: 'Name', value: 'String' } },
        },
      ],
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'openItemsForAgent' },
            arguments: [
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'agentId' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'agentId' } },
              },
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'kind' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'kind' } },
              },
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'asOf' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'asOf' } },
              },
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'entityId' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'entityId' } },
              },
            ],
            selectionSet: {
              kind: 'SelectionSet',
              selections: [
                { kind: 'FragmentSpread', name: { kind: 'Name', value: 'OpenItemFields' } },
              ],
            },
          },
        ],
      },
    },
    {
      kind: 'FragmentDefinition',
      name: { kind: 'Name', value: 'OpenItemFields' },
      typeCondition: { kind: 'NamedType', name: { kind: 'Name', value: 'OpenItem' } },
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          { kind: 'Field', name: { kind: 'Name', value: 'eventId' } },
          { kind: 'Field', name: { kind: 'Name', value: 'entityId' } },
          { kind: 'Field', name: { kind: 'Name', value: 'agentId' } },
          { kind: 'Field', name: { kind: 'Name', value: 'occurredOn' } },
          { kind: 'Field', name: { kind: 'Name', value: 'documentNumber' } },
          { kind: 'Field', name: { kind: 'Name', value: 'description' } },
          { kind: 'Field', name: { kind: 'Name', value: 'originalCents' } },
          { kind: 'Field', name: { kind: 'Name', value: 'settledCents' } },
          { kind: 'Field', name: { kind: 'Name', value: 'openCents' } },
          { kind: 'Field', name: { kind: 'Name', value: 'currency' } },
          { kind: 'Field', name: { kind: 'Name', value: 'dueDate' } },
          { kind: 'Field', name: { kind: 'Name', value: 'dueDateBasis' } },
          { kind: 'Field', name: { kind: 'Name', value: 'daysPastDue' } },
          { kind: 'Field', name: { kind: 'Name', value: 'bucket' } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<OpenItemsForAgentQuery, OpenItemsForAgentQueryVariables>
export const DischargeCandidatesDocument = {
  kind: 'Document',
  definitions: [
    {
      kind: 'OperationDefinition',
      operation: 'query',
      name: { kind: 'Name', value: 'DischargeCandidates' },
      variableDefinitions: [
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'eventId' } },
          type: {
            kind: 'NonNullType',
            type: { kind: 'NamedType', name: { kind: 'Name', value: 'String' } },
          },
        },
      ],
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'dischargeCandidates' },
            arguments: [
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'eventId' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'eventId' } },
              },
            ],
            selectionSet: {
              kind: 'SelectionSet',
              selections: [
                { kind: 'Field', name: { kind: 'Name', value: 'eventId' } },
                { kind: 'Field', name: { kind: 'Name', value: 'kind' } },
                { kind: 'Field', name: { kind: 'Name', value: 'amountCents' } },
                { kind: 'Field', name: { kind: 'Name', value: 'classifiedToControl' } },
                {
                  kind: 'Field',
                  name: { kind: 'Name', value: 'candidates' },
                  selectionSet: {
                    kind: 'SelectionSet',
                    selections: [
                      { kind: 'FragmentSpread', name: { kind: 'Name', value: 'OpenItemFields' } },
                      {
                        kind: 'Field',
                        name: { kind: 'Name', value: 'accounts' },
                        selectionSet: {
                          kind: 'SelectionSet',
                          selections: [
                            { kind: 'Field', name: { kind: 'Name', value: 'elementId' } },
                            { kind: 'Field', name: { kind: 'Name', value: 'code' } },
                            { kind: 'Field', name: { kind: 'Name', value: 'name' } },
                          ],
                        },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: 'FragmentDefinition',
      name: { kind: 'Name', value: 'OpenItemFields' },
      typeCondition: { kind: 'NamedType', name: { kind: 'Name', value: 'OpenItem' } },
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          { kind: 'Field', name: { kind: 'Name', value: 'eventId' } },
          { kind: 'Field', name: { kind: 'Name', value: 'entityId' } },
          { kind: 'Field', name: { kind: 'Name', value: 'agentId' } },
          { kind: 'Field', name: { kind: 'Name', value: 'occurredOn' } },
          { kind: 'Field', name: { kind: 'Name', value: 'documentNumber' } },
          { kind: 'Field', name: { kind: 'Name', value: 'description' } },
          { kind: 'Field', name: { kind: 'Name', value: 'originalCents' } },
          { kind: 'Field', name: { kind: 'Name', value: 'settledCents' } },
          { kind: 'Field', name: { kind: 'Name', value: 'openCents' } },
          { kind: 'Field', name: { kind: 'Name', value: 'currency' } },
          { kind: 'Field', name: { kind: 'Name', value: 'dueDate' } },
          { kind: 'Field', name: { kind: 'Name', value: 'dueDateBasis' } },
          { kind: 'Field', name: { kind: 'Name', value: 'daysPastDue' } },
          { kind: 'Field', name: { kind: 'Name', value: 'bucket' } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<DischargeCandidatesQuery, DischargeCandidatesQueryVariables>
export const GetLedgerAgentDocument = {
  kind: 'Document',
  definitions: [
    {
      kind: 'OperationDefinition',
      operation: 'query',
      name: { kind: 'Name', value: 'GetLedgerAgent' },
      variableDefinitions: [
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'id' } },
          type: {
            kind: 'NonNullType',
            type: { kind: 'NamedType', name: { kind: 'Name', value: 'String' } },
          },
        },
      ],
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'agent' },
            arguments: [
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'id' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'id' } },
              },
            ],
            selectionSet: {
              kind: 'SelectionSet',
              selections: [
                { kind: 'Field', name: { kind: 'Name', value: 'id' } },
                { kind: 'Field', name: { kind: 'Name', value: 'agentType' } },
                { kind: 'Field', name: { kind: 'Name', value: 'name' } },
                { kind: 'Field', name: { kind: 'Name', value: 'legalName' } },
                { kind: 'Field', name: { kind: 'Name', value: 'taxId' } },
                { kind: 'Field', name: { kind: 'Name', value: 'registrationNumber' } },
                { kind: 'Field', name: { kind: 'Name', value: 'duns' } },
                { kind: 'Field', name: { kind: 'Name', value: 'lei' } },
                { kind: 'Field', name: { kind: 'Name', value: 'email' } },
                { kind: 'Field', name: { kind: 'Name', value: 'phone' } },
                { kind: 'Field', name: { kind: 'Name', value: 'address' } },
                { kind: 'Field', name: { kind: 'Name', value: 'source' } },
                { kind: 'Field', name: { kind: 'Name', value: 'externalId' } },
                { kind: 'Field', name: { kind: 'Name', value: 'isActive' } },
                { kind: 'Field', name: { kind: 'Name', value: 'is1099Recipient' } },
                {
                  kind: 'Field',
                  name: { kind: 'Name', value: 'classification' },
                  selectionSet: {
                    kind: 'SelectionSet',
                    selections: [
                      { kind: 'Field', name: { kind: 'Name', value: 'entityId' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'elementId' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'accountName' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'mode' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'confirmations' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'overrides' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'setBy' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'setAt' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'learnedFrom' } },
                    ],
                  },
                },
                {
                  kind: 'Field',
                  name: { kind: 'Name', value: 'classifications' },
                  selectionSet: {
                    kind: 'SelectionSet',
                    selections: [
                      { kind: 'Field', name: { kind: 'Name', value: 'entityId' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'elementId' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'accountName' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'mode' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'confirmations' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'overrides' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'setBy' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'setAt' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'learnedFrom' } },
                    ],
                  },
                },
                { kind: 'Field', name: { kind: 'Name', value: 'createdAt' } },
                { kind: 'Field', name: { kind: 'Name', value: 'updatedAt' } },
                { kind: 'Field', name: { kind: 'Name', value: 'createdBy' } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<GetLedgerAgentQuery, GetLedgerAgentQueryVariables>
export const ListLedgerAgentsDocument = {
  kind: 'Document',
  definitions: [
    {
      kind: 'OperationDefinition',
      operation: 'query',
      name: { kind: 'Name', value: 'ListLedgerAgents' },
      variableDefinitions: [
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'agentType' } },
          type: { kind: 'NamedType', name: { kind: 'Name', value: 'String' } },
        },
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'source' } },
          type: { kind: 'NamedType', name: { kind: 'Name', value: 'String' } },
        },
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'isActive' } },
          type: { kind: 'NamedType', name: { kind: 'Name', value: 'Boolean' } },
          defaultValue: { kind: 'BooleanValue', value: true },
        },
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'limit' } },
          type: {
            kind: 'NonNullType',
            type: { kind: 'NamedType', name: { kind: 'Name', value: 'Int' } },
          },
          defaultValue: { kind: 'IntValue', value: '50' },
        },
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'offset' } },
          type: {
            kind: 'NonNullType',
            type: { kind: 'NamedType', name: { kind: 'Name', value: 'Int' } },
          },
          defaultValue: { kind: 'IntValue', value: '0' },
        },
      ],
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'agents' },
            arguments: [
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'agentType' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'agentType' } },
              },
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'source' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'source' } },
              },
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'isActive' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'isActive' } },
              },
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'limit' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'limit' } },
              },
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'offset' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'offset' } },
              },
            ],
            selectionSet: {
              kind: 'SelectionSet',
              selections: [
                { kind: 'Field', name: { kind: 'Name', value: 'id' } },
                { kind: 'Field', name: { kind: 'Name', value: 'agentType' } },
                { kind: 'Field', name: { kind: 'Name', value: 'name' } },
                { kind: 'Field', name: { kind: 'Name', value: 'legalName' } },
                { kind: 'Field', name: { kind: 'Name', value: 'taxId' } },
                { kind: 'Field', name: { kind: 'Name', value: 'registrationNumber' } },
                { kind: 'Field', name: { kind: 'Name', value: 'duns' } },
                { kind: 'Field', name: { kind: 'Name', value: 'lei' } },
                { kind: 'Field', name: { kind: 'Name', value: 'email' } },
                { kind: 'Field', name: { kind: 'Name', value: 'phone' } },
                { kind: 'Field', name: { kind: 'Name', value: 'address' } },
                { kind: 'Field', name: { kind: 'Name', value: 'source' } },
                { kind: 'Field', name: { kind: 'Name', value: 'externalId' } },
                { kind: 'Field', name: { kind: 'Name', value: 'isActive' } },
                { kind: 'Field', name: { kind: 'Name', value: 'is1099Recipient' } },
                {
                  kind: 'Field',
                  name: { kind: 'Name', value: 'classification' },
                  selectionSet: {
                    kind: 'SelectionSet',
                    selections: [
                      { kind: 'Field', name: { kind: 'Name', value: 'entityId' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'elementId' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'accountName' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'mode' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'confirmations' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'overrides' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'setBy' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'setAt' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'learnedFrom' } },
                    ],
                  },
                },
                {
                  kind: 'Field',
                  name: { kind: 'Name', value: 'classifications' },
                  selectionSet: {
                    kind: 'SelectionSet',
                    selections: [
                      { kind: 'Field', name: { kind: 'Name', value: 'entityId' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'elementId' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'accountName' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'mode' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'confirmations' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'overrides' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'setBy' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'setAt' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'learnedFrom' } },
                    ],
                  },
                },
                { kind: 'Field', name: { kind: 'Name', value: 'createdAt' } },
                { kind: 'Field', name: { kind: 'Name', value: 'updatedAt' } },
                { kind: 'Field', name: { kind: 'Name', value: 'createdBy' } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<ListLedgerAgentsQuery, ListLedgerAgentsQueryVariables>
export const GetLedgerAllocationShareDocument = {
  kind: 'Document',
  definitions: [
    {
      kind: 'OperationDefinition',
      operation: 'query',
      name: { kind: 'Name', value: 'GetLedgerAllocationShare' },
      variableDefinitions: [
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'entityId' } },
          type: {
            kind: 'NonNullType',
            type: { kind: 'NamedType', name: { kind: 'Name', value: 'String' } },
          },
        },
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'period' } },
          type: {
            kind: 'NonNullType',
            type: { kind: 'NamedType', name: { kind: 'Name', value: 'String' } },
          },
        },
      ],
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'allocationShare' },
            arguments: [
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'entityId' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'entityId' } },
              },
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'period' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'period' } },
              },
            ],
            selectionSet: {
              kind: 'SelectionSet',
              selections: [
                { kind: 'Field', name: { kind: 'Name', value: 'entityId' } },
                { kind: 'Field', name: { kind: 'Name', value: 'entityName' } },
                { kind: 'Field', name: { kind: 'Name', value: 'period' } },
                { kind: 'Field', name: { kind: 'Name', value: 'consolidationMethod' } },
                { kind: 'Field', name: { kind: 'Name', value: 'ownershipPct' } },
                { kind: 'Field', name: { kind: 'Name', value: 'outsidePct' } },
                { kind: 'Field', name: { kind: 'Name', value: 'monthResult' } },
                { kind: 'Field', name: { kind: 'Name', value: 'proRataAmount' } },
                {
                  kind: 'Field',
                  name: { kind: 'Name', value: 'override' },
                  selectionSet: {
                    kind: 'SelectionSet',
                    selections: [
                      {
                        kind: 'FragmentSpread',
                        name: { kind: 'Name', value: 'AllocationOverrideFields' },
                      },
                    ],
                  },
                },
                { kind: 'Field', name: { kind: 'Name', value: 'effectiveAmount' } },
                { kind: 'Field', name: { kind: 'Name', value: 'closed' } },
              ],
            },
          },
        ],
      },
    },
    {
      kind: 'FragmentDefinition',
      name: { kind: 'Name', value: 'AllocationOverrideFields' },
      typeCondition: {
        kind: 'NamedType',
        name: { kind: 'Name', value: 'AllocationOverrideRecord' },
      },
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          { kind: 'Field', name: { kind: 'Name', value: 'period' } },
          { kind: 'Field', name: { kind: 'Name', value: 'amount' } },
          { kind: 'Field', name: { kind: 'Name', value: 'percentage' } },
          { kind: 'Field', name: { kind: 'Name', value: 'basis' } },
          { kind: 'Field', name: { kind: 'Name', value: 'setBy' } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<GetLedgerAllocationShareQuery, GetLedgerAllocationShareQueryVariables>
export const ListLedgerAllocationOverridesDocument = {
  kind: 'Document',
  definitions: [
    {
      kind: 'OperationDefinition',
      operation: 'query',
      name: { kind: 'Name', value: 'ListLedgerAllocationOverrides' },
      variableDefinitions: [
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'entityId' } },
          type: {
            kind: 'NonNullType',
            type: { kind: 'NamedType', name: { kind: 'Name', value: 'String' } },
          },
        },
      ],
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'allocationOverrides' },
            arguments: [
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'entityId' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'entityId' } },
              },
            ],
            selectionSet: {
              kind: 'SelectionSet',
              selections: [
                { kind: 'Field', name: { kind: 'Name', value: 'entityId' } },
                {
                  kind: 'Field',
                  name: { kind: 'Name', value: 'overrides' },
                  selectionSet: {
                    kind: 'SelectionSet',
                    selections: [
                      {
                        kind: 'FragmentSpread',
                        name: { kind: 'Name', value: 'AllocationOverrideFields' },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: 'FragmentDefinition',
      name: { kind: 'Name', value: 'AllocationOverrideFields' },
      typeCondition: {
        kind: 'NamedType',
        name: { kind: 'Name', value: 'AllocationOverrideRecord' },
      },
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          { kind: 'Field', name: { kind: 'Name', value: 'period' } },
          { kind: 'Field', name: { kind: 'Name', value: 'amount' } },
          { kind: 'Field', name: { kind: 'Name', value: 'percentage' } },
          { kind: 'Field', name: { kind: 'Name', value: 'basis' } },
          { kind: 'Field', name: { kind: 'Name', value: 'setBy' } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ListLedgerAllocationOverridesQuery,
  ListLedgerAllocationOverridesQueryVariables
>
export const ListLedgerBankAccountsDocument = {
  kind: 'Document',
  definitions: [
    {
      kind: 'OperationDefinition',
      operation: 'query',
      name: { kind: 'Name', value: 'ListLedgerBankAccounts' },
      variableDefinitions: [
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'entityId' } },
          type: { kind: 'NamedType', name: { kind: 'Name', value: 'String' } },
        },
      ],
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'bankAccounts' },
            arguments: [
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'entityId' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'entityId' } },
              },
            ],
            selectionSet: {
              kind: 'SelectionSet',
              selections: [
                { kind: 'Field', name: { kind: 'Name', value: 'total' } },
                {
                  kind: 'Field',
                  name: { kind: 'Name', value: 'accounts' },
                  selectionSet: {
                    kind: 'SelectionSet',
                    selections: [
                      { kind: 'Field', name: { kind: 'Name', value: 'id' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'code' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'name' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'kind' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'balanceType' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'isActive' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'entityId' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'entityName' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'source' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'connectionId' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'institution' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'feedAccountId' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'feedAccountName' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'feedAccountKind' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'connectionStatus' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'lastSyncAt' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'lastSyncStatus' } },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<ListLedgerBankAccountsQuery, ListLedgerBankAccountsQueryVariables>
export const ListLedgerBlockedSourceGraphsDocument = {
  kind: 'Document',
  definitions: [
    {
      kind: 'OperationDefinition',
      operation: 'query',
      name: { kind: 'Name', value: 'ListLedgerBlockedSourceGraphs' },
      variableDefinitions: [
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'limit' } },
          type: {
            kind: 'NonNullType',
            type: { kind: 'NamedType', name: { kind: 'Name', value: 'Int' } },
          },
          defaultValue: { kind: 'IntValue', value: '100' },
        },
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'offset' } },
          type: {
            kind: 'NonNullType',
            type: { kind: 'NamedType', name: { kind: 'Name', value: 'Int' } },
          },
          defaultValue: { kind: 'IntValue', value: '0' },
        },
      ],
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'blockedSourceGraphs' },
            arguments: [
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'limit' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'limit' } },
              },
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'offset' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'offset' } },
              },
            ],
            selectionSet: {
              kind: 'SelectionSet',
              selections: [
                {
                  kind: 'Field',
                  name: { kind: 'Name', value: 'blockedSourceGraphs' },
                  selectionSet: {
                    kind: 'SelectionSet',
                    selections: [
                      { kind: 'Field', name: { kind: 'Name', value: 'id' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'sourceGraphId' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'sourceGraphName' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'blockedBy' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'blockedAt' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'reason' } },
                    ],
                  },
                },
                {
                  kind: 'Field',
                  name: { kind: 'Name', value: 'pagination' },
                  selectionSet: {
                    kind: 'SelectionSet',
                    selections: [
                      { kind: 'Field', name: { kind: 'Name', value: 'total' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'limit' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'offset' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'hasMore' } },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ListLedgerBlockedSourceGraphsQuery,
  ListLedgerBlockedSourceGraphsQueryVariables
>
export const ListChartTemplatesDocument = {
  kind: 'Document',
  definitions: [
    {
      kind: 'OperationDefinition',
      operation: 'query',
      name: { kind: 'Name', value: 'ListChartTemplates' },
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'chartTemplates' },
            selectionSet: {
              kind: 'SelectionSet',
              selections: [
                { kind: 'Field', name: { kind: 'Name', value: 'key' } },
                { kind: 'Field', name: { kind: 'Name', value: 'displayName' } },
                { kind: 'Field', name: { kind: 'Name', value: 'description' } },
                { kind: 'Field', name: { kind: 'Name', value: 'accountCount' } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<ListChartTemplatesQuery, ListChartTemplatesQueryVariables>
export const ClassificationStatsDocument = {
  kind: 'Document',
  definitions: [
    {
      kind: 'OperationDefinition',
      operation: 'query',
      name: { kind: 'Name', value: 'ClassificationStats' },
      variableDefinitions: [
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'period' } },
          type: {
            kind: 'NonNullType',
            type: { kind: 'NamedType', name: { kind: 'Name', value: 'String' } },
          },
        },
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'entityId' } },
          type: { kind: 'NamedType', name: { kind: 'Name', value: 'String' } },
        },
      ],
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'classificationStats' },
            arguments: [
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'period' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'period' } },
              },
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'entityId' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'entityId' } },
              },
            ],
            selectionSet: {
              kind: 'SelectionSet',
              selections: [
                { kind: 'Field', name: { kind: 'Name', value: 'period' } },
                { kind: 'Field', name: { kind: 'Name', value: 'entityId' } },
                { kind: 'Field', name: { kind: 'Name', value: 'lines' } },
                { kind: 'Field', name: { kind: 'Name', value: 'accepted' } },
                { kind: 'Field', name: { kind: 'Name', value: 'overridden' } },
                { kind: 'Field', name: { kind: 'Name', value: 'unsuggested' } },
                { kind: 'Field', name: { kind: 'Name', value: 'split' } },
                { kind: 'Field', name: { kind: 'Name', value: 'unstamped' } },
                { kind: 'Field', name: { kind: 'Name', value: 'humanChoiceShare' } },
                { kind: 'Field', name: { kind: 'Name', value: 'openLines' } },
                {
                  kind: 'Field',
                  name: { kind: 'Name', value: 'bySource' },
                  selectionSet: {
                    kind: 'SelectionSet',
                    selections: [
                      { kind: 'Field', name: { kind: 'Name', value: 'source' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'lines' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'accepted' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'overridden' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'unsuggested' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'split' } },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<ClassificationStatsQuery, ClassificationStatsQueryVariables>
export const GetLedgerClosingBookStructuresDocument = {
  kind: 'Document',
  definitions: [
    {
      kind: 'OperationDefinition',
      operation: 'query',
      name: { kind: 'Name', value: 'GetLedgerClosingBookStructures' },
      variableDefinitions: [
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'entityId' } },
          type: { kind: 'NamedType', name: { kind: 'Name', value: 'String' } },
        },
      ],
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'closingBookStructures' },
            arguments: [
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'entityId' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'entityId' } },
              },
            ],
            selectionSet: {
              kind: 'SelectionSet',
              selections: [
                { kind: 'Field', name: { kind: 'Name', value: 'hasData' } },
                {
                  kind: 'Field',
                  name: { kind: 'Name', value: 'categories' },
                  selectionSet: {
                    kind: 'SelectionSet',
                    selections: [
                      { kind: 'Field', name: { kind: 'Name', value: 'label' } },
                      {
                        kind: 'Field',
                        name: { kind: 'Name', value: 'items' },
                        selectionSet: {
                          kind: 'SelectionSet',
                          selections: [
                            { kind: 'Field', name: { kind: 'Name', value: 'id' } },
                            { kind: 'Field', name: { kind: 'Name', value: 'name' } },
                            { kind: 'Field', name: { kind: 'Name', value: 'itemType' } },
                            { kind: 'Field', name: { kind: 'Name', value: 'blockType' } },
                            { kind: 'Field', name: { kind: 'Name', value: 'reportId' } },
                            { kind: 'Field', name: { kind: 'Name', value: 'status' } },
                          ],
                        },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  GetLedgerClosingBookStructuresQuery,
  GetLedgerClosingBookStructuresQueryVariables
>
export const ListLedgerDimensionsDocument = {
  kind: 'Document',
  definitions: [
    {
      kind: 'OperationDefinition',
      operation: 'query',
      name: { kind: 'Name', value: 'ListLedgerDimensions' },
      variableDefinitions: [
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'dimensionType' } },
          type: { kind: 'NamedType', name: { kind: 'Name', value: 'String' } },
        },
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'includeInactive' } },
          type: {
            kind: 'NonNullType',
            type: { kind: 'NamedType', name: { kind: 'Name', value: 'Boolean' } },
          },
          defaultValue: { kind: 'BooleanValue', value: false },
        },
      ],
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'dimensions' },
            arguments: [
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'dimensionType' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'dimensionType' } },
              },
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'includeInactive' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'includeInactive' } },
              },
            ],
            selectionSet: {
              kind: 'SelectionSet',
              selections: [
                { kind: 'Field', name: { kind: 'Name', value: 'types' } },
                {
                  kind: 'Field',
                  name: { kind: 'Name', value: 'dimensions' },
                  selectionSet: {
                    kind: 'SelectionSet',
                    selections: [
                      { kind: 'Field', name: { kind: 'Name', value: 'id' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'dimensionType' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'name' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'value' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'source' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'isActive' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'lineCount' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'createdAt' } },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<ListLedgerDimensionsQuery, ListLedgerDimensionsQueryVariables>
export const ListLedgerElementsDocument = {
  kind: 'Document',
  definitions: [
    {
      kind: 'OperationDefinition',
      operation: 'query',
      name: { kind: 'Name', value: 'ListLedgerElements' },
      variableDefinitions: [
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'taxonomyId' } },
          type: { kind: 'NamedType', name: { kind: 'Name', value: 'String' } },
        },
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'source' } },
          type: { kind: 'NamedType', name: { kind: 'Name', value: 'String' } },
        },
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'classification' } },
          type: { kind: 'NamedType', name: { kind: 'Name', value: 'String' } },
        },
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'isAbstract' } },
          type: { kind: 'NamedType', name: { kind: 'Name', value: 'Boolean' } },
        },
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'includeInactive' } },
          type: {
            kind: 'NonNullType',
            type: { kind: 'NamedType', name: { kind: 'Name', value: 'Boolean' } },
          },
          defaultValue: { kind: 'BooleanValue', value: false },
        },
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'limit' } },
          type: {
            kind: 'NonNullType',
            type: { kind: 'NamedType', name: { kind: 'Name', value: 'Int' } },
          },
          defaultValue: { kind: 'IntValue', value: '100' },
        },
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'offset' } },
          type: {
            kind: 'NonNullType',
            type: { kind: 'NamedType', name: { kind: 'Name', value: 'Int' } },
          },
          defaultValue: { kind: 'IntValue', value: '0' },
        },
      ],
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'elements' },
            arguments: [
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'taxonomyId' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'taxonomyId' } },
              },
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'source' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'source' } },
              },
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'classification' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'classification' } },
              },
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'isAbstract' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'isAbstract' } },
              },
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'includeInactive' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'includeInactive' } },
              },
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'limit' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'limit' } },
              },
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'offset' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'offset' } },
              },
            ],
            selectionSet: {
              kind: 'SelectionSet',
              selections: [
                {
                  kind: 'Field',
                  name: { kind: 'Name', value: 'elements' },
                  selectionSet: {
                    kind: 'SelectionSet',
                    selections: [
                      { kind: 'Field', name: { kind: 'Name', value: 'id' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'code' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'name' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'description' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'qname' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'namespace' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'trait' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'subClassification' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'balanceType' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'periodType' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'isAbstract' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'elementType' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'source' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'taxonomyId' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'parentId' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'depth' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'isActive' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'externalId' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'externalSource' } },
                    ],
                  },
                },
                {
                  kind: 'Field',
                  name: { kind: 'Name', value: 'pagination' },
                  selectionSet: {
                    kind: 'SelectionSet',
                    selections: [
                      { kind: 'Field', name: { kind: 'Name', value: 'total' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'limit' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'offset' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'hasMore' } },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<ListLedgerElementsQuery, ListLedgerElementsQueryVariables>
export const ListLedgerEntitiesDocument = {
  kind: 'Document',
  definitions: [
    {
      kind: 'OperationDefinition',
      operation: 'query',
      name: { kind: 'Name', value: 'ListLedgerEntities' },
      variableDefinitions: [
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'source' } },
          type: { kind: 'NamedType', name: { kind: 'Name', value: 'String' } },
        },
      ],
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'entities' },
            arguments: [
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'source' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'source' } },
              },
            ],
            selectionSet: {
              kind: 'SelectionSet',
              selections: [
                { kind: 'Field', name: { kind: 'Name', value: 'id' } },
                { kind: 'Field', name: { kind: 'Name', value: 'name' } },
                { kind: 'Field', name: { kind: 'Name', value: 'legalName' } },
                { kind: 'Field', name: { kind: 'Name', value: 'ticker' } },
                { kind: 'Field', name: { kind: 'Name', value: 'cik' } },
                { kind: 'Field', name: { kind: 'Name', value: 'industry' } },
                { kind: 'Field', name: { kind: 'Name', value: 'entityType' } },
                { kind: 'Field', name: { kind: 'Name', value: 'status' } },
                { kind: 'Field', name: { kind: 'Name', value: 'isParent' } },
                { kind: 'Field', name: { kind: 'Name', value: 'parentEntityId' } },
                { kind: 'Field', name: { kind: 'Name', value: 'ownershipPct' } },
                { kind: 'Field', name: { kind: 'Name', value: 'consolidationMethod' } },
                { kind: 'Field', name: { kind: 'Name', value: 'entityRole' } },
                { kind: 'Field', name: { kind: 'Name', value: 'joinedOn' } },
                { kind: 'Field', name: { kind: 'Name', value: 'leftOn' } },
                { kind: 'Field', name: { kind: 'Name', value: 'isFormer' } },
                { kind: 'Field', name: { kind: 'Name', value: 'source' } },
                { kind: 'Field', name: { kind: 'Name', value: 'sourceGraphId' } },
                { kind: 'Field', name: { kind: 'Name', value: 'connectionId' } },
                { kind: 'Field', name: { kind: 'Name', value: 'createdAt' } },
                { kind: 'Field', name: { kind: 'Name', value: 'updatedAt' } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<ListLedgerEntitiesQuery, ListLedgerEntitiesQueryVariables>
export const GetLedgerEntityDocument = {
  kind: 'Document',
  definitions: [
    {
      kind: 'OperationDefinition',
      operation: 'query',
      name: { kind: 'Name', value: 'GetLedgerEntity' },
      variableDefinitions: [
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'entityId' } },
          type: { kind: 'NamedType', name: { kind: 'Name', value: 'String' } },
        },
      ],
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'entity' },
            arguments: [
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'entityId' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'entityId' } },
              },
            ],
            selectionSet: {
              kind: 'SelectionSet',
              selections: [
                { kind: 'Field', name: { kind: 'Name', value: 'id' } },
                { kind: 'Field', name: { kind: 'Name', value: 'name' } },
                { kind: 'Field', name: { kind: 'Name', value: 'legalName' } },
                { kind: 'Field', name: { kind: 'Name', value: 'uri' } },
                { kind: 'Field', name: { kind: 'Name', value: 'cik' } },
                { kind: 'Field', name: { kind: 'Name', value: 'ticker' } },
                { kind: 'Field', name: { kind: 'Name', value: 'exchange' } },
                { kind: 'Field', name: { kind: 'Name', value: 'sic' } },
                { kind: 'Field', name: { kind: 'Name', value: 'sicDescription' } },
                { kind: 'Field', name: { kind: 'Name', value: 'category' } },
                { kind: 'Field', name: { kind: 'Name', value: 'stateOfIncorporation' } },
                { kind: 'Field', name: { kind: 'Name', value: 'fiscalYearEnd' } },
                { kind: 'Field', name: { kind: 'Name', value: 'taxId' } },
                { kind: 'Field', name: { kind: 'Name', value: 'lei' } },
                { kind: 'Field', name: { kind: 'Name', value: 'industry' } },
                { kind: 'Field', name: { kind: 'Name', value: 'entityType' } },
                { kind: 'Field', name: { kind: 'Name', value: 'reportingStyleId' } },
                { kind: 'Field', name: { kind: 'Name', value: 'phone' } },
                { kind: 'Field', name: { kind: 'Name', value: 'website' } },
                { kind: 'Field', name: { kind: 'Name', value: 'status' } },
                { kind: 'Field', name: { kind: 'Name', value: 'isParent' } },
                { kind: 'Field', name: { kind: 'Name', value: 'parentEntityId' } },
                { kind: 'Field', name: { kind: 'Name', value: 'ownershipPct' } },
                { kind: 'Field', name: { kind: 'Name', value: 'consolidationMethod' } },
                { kind: 'Field', name: { kind: 'Name', value: 'entityRole' } },
                { kind: 'Field', name: { kind: 'Name', value: 'joinedOn' } },
                { kind: 'Field', name: { kind: 'Name', value: 'leftOn' } },
                { kind: 'Field', name: { kind: 'Name', value: 'isFormer' } },
                { kind: 'Field', name: { kind: 'Name', value: 'source' } },
                { kind: 'Field', name: { kind: 'Name', value: 'sourceId' } },
                { kind: 'Field', name: { kind: 'Name', value: 'sourceGraphId' } },
                { kind: 'Field', name: { kind: 'Name', value: 'connectionId' } },
                { kind: 'Field', name: { kind: 'Name', value: 'addressLine1' } },
                { kind: 'Field', name: { kind: 'Name', value: 'addressCity' } },
                { kind: 'Field', name: { kind: 'Name', value: 'addressState' } },
                { kind: 'Field', name: { kind: 'Name', value: 'addressPostalCode' } },
                { kind: 'Field', name: { kind: 'Name', value: 'addressCountry' } },
                { kind: 'Field', name: { kind: 'Name', value: 'createdAt' } },
                { kind: 'Field', name: { kind: 'Name', value: 'updatedAt' } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<GetLedgerEntityQuery, GetLedgerEntityQueryVariables>
export const GetLedgerEventBlockDocument = {
  kind: 'Document',
  definitions: [
    {
      kind: 'OperationDefinition',
      operation: 'query',
      name: { kind: 'Name', value: 'GetLedgerEventBlock' },
      variableDefinitions: [
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'id' } },
          type: {
            kind: 'NonNullType',
            type: { kind: 'NamedType', name: { kind: 'Name', value: 'String' } },
          },
        },
      ],
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'eventBlock' },
            arguments: [
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'id' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'id' } },
              },
            ],
            selectionSet: {
              kind: 'SelectionSet',
              selections: [
                { kind: 'Field', name: { kind: 'Name', value: 'id' } },
                { kind: 'Field', name: { kind: 'Name', value: 'eventType' } },
                { kind: 'Field', name: { kind: 'Name', value: 'eventCategory' } },
                { kind: 'Field', name: { kind: 'Name', value: 'eventClass' } },
                { kind: 'Field', name: { kind: 'Name', value: 'status' } },
                { kind: 'Field', name: { kind: 'Name', value: 'occurredAt' } },
                { kind: 'Field', name: { kind: 'Name', value: 'effectiveAt' } },
                { kind: 'Field', name: { kind: 'Name', value: 'source' } },
                { kind: 'Field', name: { kind: 'Name', value: 'externalId' } },
                { kind: 'Field', name: { kind: 'Name', value: 'externalUrl' } },
                { kind: 'Field', name: { kind: 'Name', value: 'amount' } },
                { kind: 'Field', name: { kind: 'Name', value: 'currency' } },
                { kind: 'Field', name: { kind: 'Name', value: 'description' } },
                { kind: 'Field', name: { kind: 'Name', value: 'metadata' } },
                { kind: 'Field', name: { kind: 'Name', value: 'dimensionIds' } },
                { kind: 'Field', name: { kind: 'Name', value: 'agentId' } },
                { kind: 'Field', name: { kind: 'Name', value: 'resourceType' } },
                { kind: 'Field', name: { kind: 'Name', value: 'resourceElementId' } },
                { kind: 'Field', name: { kind: 'Name', value: 'replacedByEventId' } },
                { kind: 'Field', name: { kind: 'Name', value: 'replacesEventId' } },
                { kind: 'Field', name: { kind: 'Name', value: 'obligatedByEventId' } },
                { kind: 'Field', name: { kind: 'Name', value: 'dischargesEventId' } },
                { kind: 'Field', name: { kind: 'Name', value: 'documentId' } },
                { kind: 'Field', name: { kind: 'Name', value: 'createdAt' } },
                { kind: 'Field', name: { kind: 'Name', value: 'createdBy' } },
                {
                  kind: 'Field',
                  name: { kind: 'Name', value: 'triggeredEntries' },
                  selectionSet: {
                    kind: 'SelectionSet',
                    selections: [
                      { kind: 'Field', name: { kind: 'Name', value: 'id' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'number' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'type' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'status' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'postingDate' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'memo' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'provenance' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'totalDebit' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'totalCredit' } },
                      {
                        kind: 'Field',
                        name: { kind: 'Name', value: 'lineItems' },
                        selectionSet: {
                          kind: 'SelectionSet',
                          selections: [
                            { kind: 'Field', name: { kind: 'Name', value: 'id' } },
                            { kind: 'Field', name: { kind: 'Name', value: 'accountId' } },
                            { kind: 'Field', name: { kind: 'Name', value: 'accountName' } },
                            { kind: 'Field', name: { kind: 'Name', value: 'accountCode' } },
                            { kind: 'Field', name: { kind: 'Name', value: 'debitAmount' } },
                            { kind: 'Field', name: { kind: 'Name', value: 'creditAmount' } },
                            { kind: 'Field', name: { kind: 'Name', value: 'description' } },
                            { kind: 'Field', name: { kind: 'Name', value: 'lineOrder' } },
                          ],
                        },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<GetLedgerEventBlockQuery, GetLedgerEventBlockQueryVariables>
export const ListLedgerEventBlocksDocument = {
  kind: 'Document',
  definitions: [
    {
      kind: 'OperationDefinition',
      operation: 'query',
      name: { kind: 'Name', value: 'ListLedgerEventBlocks' },
      variableDefinitions: [
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'eventType' } },
          type: { kind: 'NamedType', name: { kind: 'Name', value: 'String' } },
        },
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'eventCategory' } },
          type: { kind: 'NamedType', name: { kind: 'Name', value: 'String' } },
        },
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'status' } },
          type: { kind: 'NamedType', name: { kind: 'Name', value: 'String' } },
        },
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'agentId' } },
          type: { kind: 'NamedType', name: { kind: 'Name', value: 'String' } },
        },
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'source' } },
          type: { kind: 'NamedType', name: { kind: 'Name', value: 'String' } },
        },
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'externalId' } },
          type: { kind: 'NamedType', name: { kind: 'Name', value: 'String' } },
        },
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'isReconcilingItem' } },
          type: { kind: 'NamedType', name: { kind: 'Name', value: 'Boolean' } },
        },
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'limit' } },
          type: {
            kind: 'NonNullType',
            type: { kind: 'NamedType', name: { kind: 'Name', value: 'Int' } },
          },
          defaultValue: { kind: 'IntValue', value: '50' },
        },
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'offset' } },
          type: {
            kind: 'NonNullType',
            type: { kind: 'NamedType', name: { kind: 'Name', value: 'Int' } },
          },
          defaultValue: { kind: 'IntValue', value: '0' },
        },
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'entityId' } },
          type: { kind: 'NamedType', name: { kind: 'Name', value: 'String' } },
        },
      ],
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'eventBlocks' },
            arguments: [
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'eventType' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'eventType' } },
              },
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'eventCategory' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'eventCategory' } },
              },
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'status' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'status' } },
              },
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'agentId' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'agentId' } },
              },
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'source' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'source' } },
              },
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'externalId' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'externalId' } },
              },
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'isReconcilingItem' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'isReconcilingItem' } },
              },
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'limit' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'limit' } },
              },
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'offset' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'offset' } },
              },
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'entityId' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'entityId' } },
              },
            ],
            selectionSet: {
              kind: 'SelectionSet',
              selections: [
                { kind: 'Field', name: { kind: 'Name', value: 'id' } },
                { kind: 'Field', name: { kind: 'Name', value: 'eventType' } },
                { kind: 'Field', name: { kind: 'Name', value: 'eventCategory' } },
                { kind: 'Field', name: { kind: 'Name', value: 'eventClass' } },
                { kind: 'Field', name: { kind: 'Name', value: 'status' } },
                { kind: 'Field', name: { kind: 'Name', value: 'occurredAt' } },
                { kind: 'Field', name: { kind: 'Name', value: 'effectiveAt' } },
                { kind: 'Field', name: { kind: 'Name', value: 'source' } },
                { kind: 'Field', name: { kind: 'Name', value: 'externalId' } },
                { kind: 'Field', name: { kind: 'Name', value: 'externalUrl' } },
                { kind: 'Field', name: { kind: 'Name', value: 'amount' } },
                { kind: 'Field', name: { kind: 'Name', value: 'currency' } },
                { kind: 'Field', name: { kind: 'Name', value: 'description' } },
                { kind: 'Field', name: { kind: 'Name', value: 'metadata' } },
                { kind: 'Field', name: { kind: 'Name', value: 'dimensionIds' } },
                { kind: 'Field', name: { kind: 'Name', value: 'agentId' } },
                { kind: 'Field', name: { kind: 'Name', value: 'resourceType' } },
                { kind: 'Field', name: { kind: 'Name', value: 'resourceElementId' } },
                { kind: 'Field', name: { kind: 'Name', value: 'replacedByEventId' } },
                { kind: 'Field', name: { kind: 'Name', value: 'replacesEventId' } },
                { kind: 'Field', name: { kind: 'Name', value: 'obligatedByEventId' } },
                { kind: 'Field', name: { kind: 'Name', value: 'dischargesEventId' } },
                { kind: 'Field', name: { kind: 'Name', value: 'documentId' } },
                { kind: 'Field', name: { kind: 'Name', value: 'createdAt' } },
                { kind: 'Field', name: { kind: 'Name', value: 'createdBy' } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<ListLedgerEventBlocksQuery, ListLedgerEventBlocksQueryVariables>
export const ListLedgerEventHandlersDocument = {
  kind: 'Document',
  definitions: [
    {
      kind: 'OperationDefinition',
      operation: 'query',
      name: { kind: 'Name', value: 'ListLedgerEventHandlers' },
      variableDefinitions: [
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'eventType' } },
          type: { kind: 'NamedType', name: { kind: 'Name', value: 'String' } },
        },
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'isActive' } },
          type: { kind: 'NamedType', name: { kind: 'Name', value: 'Boolean' } },
        },
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'awaitingApproval' } },
          type: { kind: 'NamedType', name: { kind: 'Name', value: 'Boolean' } },
        },
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'limit' } },
          type: {
            kind: 'NonNullType',
            type: { kind: 'NamedType', name: { kind: 'Name', value: 'Int' } },
          },
          defaultValue: { kind: 'IntValue', value: '100' },
        },
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'offset' } },
          type: {
            kind: 'NonNullType',
            type: { kind: 'NamedType', name: { kind: 'Name', value: 'Int' } },
          },
          defaultValue: { kind: 'IntValue', value: '0' },
        },
      ],
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'eventHandlers' },
            arguments: [
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'eventType' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'eventType' } },
              },
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'isActive' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'isActive' } },
              },
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'awaitingApproval' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'awaitingApproval' } },
              },
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'limit' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'limit' } },
              },
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'offset' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'offset' } },
              },
            ],
            selectionSet: {
              kind: 'SelectionSet',
              selections: [
                {
                  kind: 'Field',
                  name: { kind: 'Name', value: 'eventHandlers' },
                  selectionSet: {
                    kind: 'SelectionSet',
                    selections: [
                      {
                        kind: 'FragmentSpread',
                        name: { kind: 'Name', value: 'EventHandlerFields' },
                      },
                    ],
                  },
                },
                {
                  kind: 'Field',
                  name: { kind: 'Name', value: 'pagination' },
                  selectionSet: {
                    kind: 'SelectionSet',
                    selections: [
                      { kind: 'Field', name: { kind: 'Name', value: 'total' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'limit' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'offset' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'hasMore' } },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: 'FragmentDefinition',
      name: { kind: 'Name', value: 'EventHandlerFields' },
      typeCondition: { kind: 'NamedType', name: { kind: 'Name', value: 'EventHandler' } },
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          { kind: 'Field', name: { kind: 'Name', value: 'id' } },
          { kind: 'Field', name: { kind: 'Name', value: 'name' } },
          { kind: 'Field', name: { kind: 'Name', value: 'description' } },
          { kind: 'Field', name: { kind: 'Name', value: 'eventType' } },
          { kind: 'Field', name: { kind: 'Name', value: 'eventCategory' } },
          { kind: 'Field', name: { kind: 'Name', value: 'matchSource' } },
          { kind: 'Field', name: { kind: 'Name', value: 'matchAgentType' } },
          { kind: 'Field', name: { kind: 'Name', value: 'matchResourceType' } },
          { kind: 'Field', name: { kind: 'Name', value: 'matchMetadataExpression' } },
          { kind: 'Field', name: { kind: 'Name', value: 'transactionTemplate' } },
          { kind: 'Field', name: { kind: 'Name', value: 'priority' } },
          { kind: 'Field', name: { kind: 'Name', value: 'isActive' } },
          { kind: 'Field', name: { kind: 'Name', value: 'origin' } },
          { kind: 'Field', name: { kind: 'Name', value: 'suggestedBy' } },
          { kind: 'Field', name: { kind: 'Name', value: 'confidence' } },
          { kind: 'Field', name: { kind: 'Name', value: 'approvedBy' } },
          { kind: 'Field', name: { kind: 'Name', value: 'approvedAt' } },
          { kind: 'Field', name: { kind: 'Name', value: 'awaitingApproval' } },
          { kind: 'Field', name: { kind: 'Name', value: 'createdAt' } },
          { kind: 'Field', name: { kind: 'Name', value: 'updatedAt' } },
          { kind: 'Field', name: { kind: 'Name', value: 'createdBy' } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<ListLedgerEventHandlersQuery, ListLedgerEventHandlersQueryVariables>
export const GetLedgerEventHandlerDocument = {
  kind: 'Document',
  definitions: [
    {
      kind: 'OperationDefinition',
      operation: 'query',
      name: { kind: 'Name', value: 'GetLedgerEventHandler' },
      variableDefinitions: [
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'id' } },
          type: {
            kind: 'NonNullType',
            type: { kind: 'NamedType', name: { kind: 'Name', value: 'String' } },
          },
        },
      ],
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'eventHandler' },
            arguments: [
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'id' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'id' } },
              },
            ],
            selectionSet: {
              kind: 'SelectionSet',
              selections: [
                { kind: 'FragmentSpread', name: { kind: 'Name', value: 'EventHandlerFields' } },
              ],
            },
          },
        ],
      },
    },
    {
      kind: 'FragmentDefinition',
      name: { kind: 'Name', value: 'EventHandlerFields' },
      typeCondition: { kind: 'NamedType', name: { kind: 'Name', value: 'EventHandler' } },
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          { kind: 'Field', name: { kind: 'Name', value: 'id' } },
          { kind: 'Field', name: { kind: 'Name', value: 'name' } },
          { kind: 'Field', name: { kind: 'Name', value: 'description' } },
          { kind: 'Field', name: { kind: 'Name', value: 'eventType' } },
          { kind: 'Field', name: { kind: 'Name', value: 'eventCategory' } },
          { kind: 'Field', name: { kind: 'Name', value: 'matchSource' } },
          { kind: 'Field', name: { kind: 'Name', value: 'matchAgentType' } },
          { kind: 'Field', name: { kind: 'Name', value: 'matchResourceType' } },
          { kind: 'Field', name: { kind: 'Name', value: 'matchMetadataExpression' } },
          { kind: 'Field', name: { kind: 'Name', value: 'transactionTemplate' } },
          { kind: 'Field', name: { kind: 'Name', value: 'priority' } },
          { kind: 'Field', name: { kind: 'Name', value: 'isActive' } },
          { kind: 'Field', name: { kind: 'Name', value: 'origin' } },
          { kind: 'Field', name: { kind: 'Name', value: 'suggestedBy' } },
          { kind: 'Field', name: { kind: 'Name', value: 'confidence' } },
          { kind: 'Field', name: { kind: 'Name', value: 'approvedBy' } },
          { kind: 'Field', name: { kind: 'Name', value: 'approvedAt' } },
          { kind: 'Field', name: { kind: 'Name', value: 'awaitingApproval' } },
          { kind: 'Field', name: { kind: 'Name', value: 'createdAt' } },
          { kind: 'Field', name: { kind: 'Name', value: 'updatedAt' } },
          { kind: 'Field', name: { kind: 'Name', value: 'createdBy' } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<GetLedgerEventHandlerQuery, GetLedgerEventHandlerQueryVariables>
export const GetLedgerFiscalCalendarDocument = {
  kind: 'Document',
  definitions: [
    {
      kind: 'OperationDefinition',
      operation: 'query',
      name: { kind: 'Name', value: 'GetLedgerFiscalCalendar' },
      variableDefinitions: [
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'entityId' } },
          type: { kind: 'NamedType', name: { kind: 'Name', value: 'String' } },
        },
      ],
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'fiscalCalendar' },
            arguments: [
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'entityId' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'entityId' } },
              },
            ],
            selectionSet: {
              kind: 'SelectionSet',
              selections: [
                { kind: 'Field', name: { kind: 'Name', value: 'graphId' } },
                { kind: 'Field', name: { kind: 'Name', value: 'entityId' } },
                { kind: 'Field', name: { kind: 'Name', value: 'fiscalYearStartMonth' } },
                { kind: 'Field', name: { kind: 'Name', value: 'closedThrough' } },
                { kind: 'Field', name: { kind: 'Name', value: 'closeTarget' } },
                { kind: 'Field', name: { kind: 'Name', value: 'gapPeriods' } },
                { kind: 'Field', name: { kind: 'Name', value: 'catchUpSequence' } },
                { kind: 'Field', name: { kind: 'Name', value: 'closeableNow' } },
                { kind: 'Field', name: { kind: 'Name', value: 'blockers' } },
                { kind: 'Field', name: { kind: 'Name', value: 'pendingObligationCount' } },
                {
                  kind: 'Field',
                  name: { kind: 'Name', value: 'pendingObligationSample' },
                  selectionSet: {
                    kind: 'SelectionSet',
                    selections: [
                      { kind: 'Field', name: { kind: 'Name', value: 'eventId' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'scheduleId' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'scheduleName' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'period' } },
                    ],
                  },
                },
                { kind: 'Field', name: { kind: 'Name', value: 'earliestPendingPeriod' } },
                { kind: 'Field', name: { kind: 'Name', value: 'strandedObligationCount' } },
                {
                  kind: 'Field',
                  name: { kind: 'Name', value: 'strandedObligationSample' },
                  selectionSet: {
                    kind: 'SelectionSet',
                    selections: [
                      { kind: 'Field', name: { kind: 'Name', value: 'eventId' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'scheduleId' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'scheduleName' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'period' } },
                    ],
                  },
                },
                { kind: 'Field', name: { kind: 'Name', value: 'syncStaleDays' } },
                { kind: 'Field', name: { kind: 'Name', value: 'reconcilingItemCount' } },
                { kind: 'Field', name: { kind: 'Name', value: 'reconcilingItemSample' } },
                { kind: 'Field', name: { kind: 'Name', value: 'unpostedSourceEventCount' } },
                { kind: 'Field', name: { kind: 'Name', value: 'unpostedSourceEventSample' } },
                { kind: 'Field', name: { kind: 'Name', value: 'unreconciledAccountCount' } },
                { kind: 'Field', name: { kind: 'Name', value: 'unreconciledAccountSample' } },
                { kind: 'Field', name: { kind: 'Name', value: 'scheduleMismatchCount' } },
                { kind: 'Field', name: { kind: 'Name', value: 'scheduleMismatchSample' } },
                { kind: 'Field', name: { kind: 'Name', value: 'unmappedAccountCount' } },
                { kind: 'Field', name: { kind: 'Name', value: 'unmappedAccountSample' } },
                { kind: 'Field', name: { kind: 'Name', value: 'heldBankLineCount' } },
                { kind: 'Field', name: { kind: 'Name', value: 'heldBankLineSample' } },
                { kind: 'Field', name: { kind: 'Name', value: 'settlementOffAccountCount' } },
                { kind: 'Field', name: { kind: 'Name', value: 'settlementOffAccountSample' } },
                { kind: 'Field', name: { kind: 'Name', value: 'groupOpenEntities' } },
                { kind: 'Field', name: { kind: 'Name', value: 'groupPendingAdjustments' } },
                { kind: 'Field', name: { kind: 'Name', value: 'groupUnexplained' } },
                { kind: 'Field', name: { kind: 'Name', value: 'groupNotFooting' } },
                { kind: 'Field', name: { kind: 'Name', value: 'lastCloseAt' } },
                { kind: 'Field', name: { kind: 'Name', value: 'initializedAt' } },
                { kind: 'Field', name: { kind: 'Name', value: 'lastSyncAt' } },
                {
                  kind: 'Field',
                  name: { kind: 'Name', value: 'periods' },
                  selectionSet: {
                    kind: 'SelectionSet',
                    selections: [
                      { kind: 'Field', name: { kind: 'Name', value: 'name' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'startDate' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'endDate' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'status' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'closedAt' } },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<GetLedgerFiscalCalendarQuery, GetLedgerFiscalCalendarQueryVariables>
export const FlowCandidatesDocument = {
  kind: 'Document',
  definitions: [
    {
      kind: 'OperationDefinition',
      operation: 'query',
      name: { kind: 'Name', value: 'FlowCandidates' },
      variableDefinitions: [
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'entityId' } },
          type: { kind: 'NamedType', name: { kind: 'Name', value: 'String' } },
        },
      ],
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'flowCandidates' },
            arguments: [
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'entityId' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'entityId' } },
              },
            ],
            selectionSet: {
              kind: 'SelectionSet',
              selections: [
                { kind: 'Field', name: { kind: 'Name', value: 'elementId' } },
                { kind: 'Field', name: { kind: 'Name', value: 'qname' } },
                { kind: 'Field', name: { kind: 'Name', value: 'name' } },
                { kind: 'Field', name: { kind: 'Name', value: 'activity' } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<FlowCandidatesQuery, FlowCandidatesQueryVariables>
export const ListIndustriesDocument = {
  kind: 'Document',
  definitions: [
    {
      kind: 'OperationDefinition',
      operation: 'query',
      name: { kind: 'Name', value: 'ListIndustries' },
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'industries' },
            selectionSet: {
              kind: 'SelectionSet',
              selections: [
                { kind: 'Field', name: { kind: 'Name', value: 'id' } },
                { kind: 'Field', name: { kind: 'Name', value: 'parentId' } },
                { kind: 'Field', name: { kind: 'Name', value: 'level' } },
                { kind: 'Field', name: { kind: 'Name', value: 'label' } },
                { kind: 'Field', name: { kind: 'Name', value: 'path' } },
                { kind: 'Field', name: { kind: 'Name', value: 'carried' } },
                { kind: 'Field', name: { kind: 'Name', value: 'replacedBy' } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<ListIndustriesQuery, ListIndustriesQueryVariables>
export const GetInformationBlockDocument = {
  kind: 'Document',
  definitions: [
    {
      kind: 'OperationDefinition',
      operation: 'query',
      name: { kind: 'Name', value: 'GetInformationBlock' },
      variableDefinitions: [
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'id' } },
          type: {
            kind: 'NonNullType',
            type: { kind: 'NamedType', name: { kind: 'Name', value: 'ID' } },
          },
        },
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'scenarioId' } },
          type: { kind: 'NamedType', name: { kind: 'Name', value: 'String' } },
        },
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'series' } },
          type: {
            kind: 'NonNullType',
            type: { kind: 'NamedType', name: { kind: 'Name', value: 'Boolean' } },
          },
          defaultValue: { kind: 'BooleanValue', value: false },
        },
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'entityId' } },
          type: { kind: 'NamedType', name: { kind: 'Name', value: 'String' } },
        },
      ],
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'informationBlock' },
            arguments: [
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'id' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'id' } },
              },
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'scenarioId' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'scenarioId' } },
              },
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'series' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'series' } },
              },
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'entityId' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'entityId' } },
              },
            ],
            selectionSet: {
              kind: 'SelectionSet',
              selections: [
                { kind: 'Field', name: { kind: 'Name', value: 'id' } },
                { kind: 'Field', name: { kind: 'Name', value: 'blockType' } },
                { kind: 'Field', name: { kind: 'Name', value: 'name' } },
                { kind: 'Field', name: { kind: 'Name', value: 'displayName' } },
                { kind: 'Field', name: { kind: 'Name', value: 'category' } },
                { kind: 'Field', name: { kind: 'Name', value: 'taxonomyId' } },
                { kind: 'Field', name: { kind: 'Name', value: 'taxonomyName' } },
                { kind: 'Field', name: { kind: 'Name', value: 'entityId' } },
                {
                  kind: 'Field',
                  name: { kind: 'Name', value: 'informationModel' },
                  selectionSet: {
                    kind: 'SelectionSet',
                    selections: [
                      { kind: 'Field', name: { kind: 'Name', value: 'conceptArrangement' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'memberArrangement' } },
                    ],
                  },
                },
                {
                  kind: 'Field',
                  name: { kind: 'Name', value: 'artifact' },
                  selectionSet: {
                    kind: 'SelectionSet',
                    selections: [
                      { kind: 'Field', name: { kind: 'Name', value: 'topic' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'rendererNote' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'template' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'mechanics' } },
                    ],
                  },
                },
                {
                  kind: 'Field',
                  name: { kind: 'Name', value: 'elements' },
                  selectionSet: {
                    kind: 'SelectionSet',
                    selections: [
                      { kind: 'Field', name: { kind: 'Name', value: 'id' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'qname' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'name' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'code' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'elementType' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'isAbstract' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'isMonetary' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'balanceType' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'periodType' } },
                    ],
                  },
                },
                {
                  kind: 'Field',
                  name: { kind: 'Name', value: 'connections' },
                  selectionSet: {
                    kind: 'SelectionSet',
                    selections: [
                      { kind: 'Field', name: { kind: 'Name', value: 'id' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'fromElementId' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'toElementId' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'associationType' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'arcrole' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'orderValue' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'weight' } },
                    ],
                  },
                },
                {
                  kind: 'Field',
                  name: { kind: 'Name', value: 'facts' },
                  selectionSet: {
                    kind: 'SelectionSet',
                    selections: [
                      { kind: 'Field', name: { kind: 'Name', value: 'id' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'elementId' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'value' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'textValue' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'factType' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'contentType' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'periodStart' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'periodEnd' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'periodType' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'unit' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'factScope' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'factSetId' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'provenance' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'frozenAt' } },
                    ],
                  },
                },
                {
                  kind: 'Field',
                  name: { kind: 'Name', value: 'rules' },
                  selectionSet: {
                    kind: 'SelectionSet',
                    selections: [
                      { kind: 'Field', name: { kind: 'Name', value: 'id' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'ruleCategory' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'rulePattern' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'ruleCheckKind' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'ruleExpression' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'ruleMessage' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'ruleSeverity' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'ruleOrigin' } },
                      {
                        kind: 'Field',
                        name: { kind: 'Name', value: 'ruleTarget' },
                        selectionSet: {
                          kind: 'SelectionSet',
                          selections: [
                            { kind: 'Field', name: { kind: 'Name', value: 'targetKind' } },
                            { kind: 'Field', name: { kind: 'Name', value: 'targetRefId' } },
                          ],
                        },
                      },
                      {
                        kind: 'Field',
                        name: { kind: 'Name', value: 'ruleVariables' },
                        selectionSet: {
                          kind: 'SelectionSet',
                          selections: [
                            { kind: 'Field', name: { kind: 'Name', value: 'variableName' } },
                            { kind: 'Field', name: { kind: 'Name', value: 'variableQname' } },
                          ],
                        },
                      },
                    ],
                  },
                },
                {
                  kind: 'Field',
                  name: { kind: 'Name', value: 'factSet' },
                  selectionSet: {
                    kind: 'SelectionSet',
                    selections: [
                      { kind: 'Field', name: { kind: 'Name', value: 'id' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'structureId' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'periodStart' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'periodEnd' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'factsetType' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'entityId' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'reportId' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'scenarioId' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'provenance' } },
                    ],
                  },
                },
                {
                  kind: 'Field',
                  name: { kind: 'Name', value: 'verificationResults' },
                  selectionSet: {
                    kind: 'SelectionSet',
                    selections: [
                      { kind: 'Field', name: { kind: 'Name', value: 'id' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'ruleId' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'structureId' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'factSetId' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'status' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'message' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'periodStart' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'periodEnd' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'evaluatedAt' } },
                    ],
                  },
                },
                {
                  kind: 'Field',
                  name: { kind: 'Name', value: 'verificationSummary' },
                  selectionSet: {
                    kind: 'SelectionSet',
                    selections: [
                      { kind: 'Field', name: { kind: 'Name', value: 'total' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'passed' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'failed' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'errored' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'skipped' } },
                      {
                        kind: 'Field',
                        name: { kind: 'Name', value: 'byCategory' },
                        selectionSet: {
                          kind: 'SelectionSet',
                          selections: [
                            { kind: 'Field', name: { kind: 'Name', value: 'category' } },
                            { kind: 'Field', name: { kind: 'Name', value: 'total' } },
                            { kind: 'Field', name: { kind: 'Name', value: 'passed' } },
                            { kind: 'Field', name: { kind: 'Name', value: 'failed' } },
                            { kind: 'Field', name: { kind: 'Name', value: 'errored' } },
                            { kind: 'Field', name: { kind: 'Name', value: 'skipped' } },
                          ],
                        },
                      },
                    ],
                  },
                },
                {
                  kind: 'Field',
                  name: { kind: 'Name', value: 'view' },
                  selectionSet: {
                    kind: 'SelectionSet',
                    selections: [
                      {
                        kind: 'Field',
                        name: { kind: 'Name', value: 'rendering' },
                        selectionSet: {
                          kind: 'SelectionSet',
                          selections: [
                            {
                              kind: 'Field',
                              name: { kind: 'Name', value: 'rows' },
                              selectionSet: {
                                kind: 'SelectionSet',
                                selections: [
                                  { kind: 'Field', name: { kind: 'Name', value: 'elementId' } },
                                  { kind: 'Field', name: { kind: 'Name', value: 'elementQname' } },
                                  { kind: 'Field', name: { kind: 'Name', value: 'elementName' } },
                                  {
                                    kind: 'Field',
                                    name: { kind: 'Name', value: 'classification' },
                                  },
                                  { kind: 'Field', name: { kind: 'Name', value: 'balanceType' } },
                                  { kind: 'Field', name: { kind: 'Name', value: 'itemType' } },
                                  { kind: 'Field', name: { kind: 'Name', value: 'values' } },
                                  { kind: 'Field', name: { kind: 'Name', value: 'textValue' } },
                                  { kind: 'Field', name: { kind: 'Name', value: 'isSubtotal' } },
                                  { kind: 'Field', name: { kind: 'Name', value: 'depth' } },
                                ],
                              },
                            },
                            {
                              kind: 'Field',
                              name: { kind: 'Name', value: 'periods' },
                              selectionSet: {
                                kind: 'SelectionSet',
                                selections: [
                                  { kind: 'Field', name: { kind: 'Name', value: 'start' } },
                                  { kind: 'Field', name: { kind: 'Name', value: 'end' } },
                                  { kind: 'Field', name: { kind: 'Name', value: 'label' } },
                                  { kind: 'Field', name: { kind: 'Name', value: 'forecast' } },
                                ],
                              },
                            },
                            {
                              kind: 'Field',
                              name: { kind: 'Name', value: 'validation' },
                              selectionSet: {
                                kind: 'SelectionSet',
                                selections: [
                                  { kind: 'Field', name: { kind: 'Name', value: 'passed' } },
                                  { kind: 'Field', name: { kind: 'Name', value: 'checks' } },
                                  { kind: 'Field', name: { kind: 'Name', value: 'failures' } },
                                  { kind: 'Field', name: { kind: 'Name', value: 'warnings' } },
                                ],
                              },
                            },
                            { kind: 'Field', name: { kind: 'Name', value: 'unmappedCount' } },
                          ],
                        },
                      },
                      {
                        kind: 'Field',
                        name: { kind: 'Name', value: 'chart' },
                        selectionSet: {
                          kind: 'SelectionSet',
                          selections: [
                            {
                              kind: 'Field',
                              name: { kind: 'Name', value: 'panels' },
                              selectionSet: {
                                kind: 'SelectionSet',
                                selections: [
                                  { kind: 'Field', name: { kind: 'Name', value: 'label' } },
                                  { kind: 'Field', name: { kind: 'Name', value: 'itemType' } },
                                  { kind: 'Field', name: { kind: 'Name', value: 'kind' } },
                                  {
                                    kind: 'Field',
                                    name: { kind: 'Name', value: 'series' },
                                    selectionSet: {
                                      kind: 'SelectionSet',
                                      selections: [
                                        { kind: 'Field', name: { kind: 'Name', value: 'key' } },
                                        {
                                          kind: 'Field',
                                          name: { kind: 'Name', value: 'elementId' },
                                        },
                                        { kind: 'Field', name: { kind: 'Name', value: 'label' } },
                                      ],
                                    },
                                  },
                                ],
                              },
                            },
                          ],
                        },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<GetInformationBlockQuery, GetInformationBlockQueryVariables>
export const GetInformationBlockWindowedDocument = {
  kind: 'Document',
  definitions: [
    {
      kind: 'OperationDefinition',
      operation: 'query',
      name: { kind: 'Name', value: 'GetInformationBlockWindowed' },
      variableDefinitions: [
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'id' } },
          type: {
            kind: 'NonNullType',
            type: { kind: 'NamedType', name: { kind: 'Name', value: 'ID' } },
          },
        },
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'scenarioId' } },
          type: { kind: 'NamedType', name: { kind: 'Name', value: 'String' } },
        },
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'series' } },
          type: {
            kind: 'NonNullType',
            type: { kind: 'NamedType', name: { kind: 'Name', value: 'Boolean' } },
          },
          defaultValue: { kind: 'BooleanValue', value: false },
        },
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'seriesHistory' } },
          type: { kind: 'NamedType', name: { kind: 'Name', value: 'Int' } },
        },
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'seriesForecast' } },
          type: { kind: 'NamedType', name: { kind: 'Name', value: 'Int' } },
        },
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'entityId' } },
          type: { kind: 'NamedType', name: { kind: 'Name', value: 'String' } },
        },
      ],
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'informationBlock' },
            arguments: [
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'id' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'id' } },
              },
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'scenarioId' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'scenarioId' } },
              },
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'series' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'series' } },
              },
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'seriesHistory' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'seriesHistory' } },
              },
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'seriesForecast' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'seriesForecast' } },
              },
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'entityId' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'entityId' } },
              },
            ],
            selectionSet: {
              kind: 'SelectionSet',
              selections: [
                { kind: 'Field', name: { kind: 'Name', value: 'id' } },
                { kind: 'Field', name: { kind: 'Name', value: 'blockType' } },
                { kind: 'Field', name: { kind: 'Name', value: 'name' } },
                { kind: 'Field', name: { kind: 'Name', value: 'displayName' } },
                { kind: 'Field', name: { kind: 'Name', value: 'category' } },
                { kind: 'Field', name: { kind: 'Name', value: 'taxonomyId' } },
                { kind: 'Field', name: { kind: 'Name', value: 'taxonomyName' } },
                { kind: 'Field', name: { kind: 'Name', value: 'entityId' } },
                {
                  kind: 'Field',
                  name: { kind: 'Name', value: 'informationModel' },
                  selectionSet: {
                    kind: 'SelectionSet',
                    selections: [
                      { kind: 'Field', name: { kind: 'Name', value: 'conceptArrangement' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'memberArrangement' } },
                    ],
                  },
                },
                {
                  kind: 'Field',
                  name: { kind: 'Name', value: 'artifact' },
                  selectionSet: {
                    kind: 'SelectionSet',
                    selections: [
                      { kind: 'Field', name: { kind: 'Name', value: 'topic' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'rendererNote' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'template' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'mechanics' } },
                    ],
                  },
                },
                {
                  kind: 'Field',
                  name: { kind: 'Name', value: 'elements' },
                  selectionSet: {
                    kind: 'SelectionSet',
                    selections: [
                      { kind: 'Field', name: { kind: 'Name', value: 'id' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'qname' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'name' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'code' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'elementType' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'isAbstract' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'isMonetary' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'balanceType' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'periodType' } },
                    ],
                  },
                },
                {
                  kind: 'Field',
                  name: { kind: 'Name', value: 'connections' },
                  selectionSet: {
                    kind: 'SelectionSet',
                    selections: [
                      { kind: 'Field', name: { kind: 'Name', value: 'id' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'fromElementId' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'toElementId' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'associationType' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'arcrole' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'orderValue' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'weight' } },
                    ],
                  },
                },
                {
                  kind: 'Field',
                  name: { kind: 'Name', value: 'facts' },
                  selectionSet: {
                    kind: 'SelectionSet',
                    selections: [
                      { kind: 'Field', name: { kind: 'Name', value: 'id' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'elementId' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'value' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'textValue' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'factType' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'contentType' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'periodStart' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'periodEnd' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'periodType' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'unit' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'factScope' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'factSetId' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'provenance' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'frozenAt' } },
                    ],
                  },
                },
                {
                  kind: 'Field',
                  name: { kind: 'Name', value: 'rules' },
                  selectionSet: {
                    kind: 'SelectionSet',
                    selections: [
                      { kind: 'Field', name: { kind: 'Name', value: 'id' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'ruleCategory' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'rulePattern' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'ruleCheckKind' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'ruleExpression' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'ruleMessage' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'ruleSeverity' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'ruleOrigin' } },
                      {
                        kind: 'Field',
                        name: { kind: 'Name', value: 'ruleTarget' },
                        selectionSet: {
                          kind: 'SelectionSet',
                          selections: [
                            { kind: 'Field', name: { kind: 'Name', value: 'targetKind' } },
                            { kind: 'Field', name: { kind: 'Name', value: 'targetRefId' } },
                          ],
                        },
                      },
                      {
                        kind: 'Field',
                        name: { kind: 'Name', value: 'ruleVariables' },
                        selectionSet: {
                          kind: 'SelectionSet',
                          selections: [
                            { kind: 'Field', name: { kind: 'Name', value: 'variableName' } },
                            { kind: 'Field', name: { kind: 'Name', value: 'variableQname' } },
                          ],
                        },
                      },
                    ],
                  },
                },
                {
                  kind: 'Field',
                  name: { kind: 'Name', value: 'factSet' },
                  selectionSet: {
                    kind: 'SelectionSet',
                    selections: [
                      { kind: 'Field', name: { kind: 'Name', value: 'id' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'structureId' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'periodStart' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'periodEnd' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'factsetType' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'entityId' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'reportId' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'scenarioId' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'provenance' } },
                    ],
                  },
                },
                {
                  kind: 'Field',
                  name: { kind: 'Name', value: 'verificationResults' },
                  selectionSet: {
                    kind: 'SelectionSet',
                    selections: [
                      { kind: 'Field', name: { kind: 'Name', value: 'id' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'ruleId' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'structureId' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'factSetId' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'status' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'message' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'periodStart' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'periodEnd' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'evaluatedAt' } },
                    ],
                  },
                },
                {
                  kind: 'Field',
                  name: { kind: 'Name', value: 'verificationSummary' },
                  selectionSet: {
                    kind: 'SelectionSet',
                    selections: [
                      { kind: 'Field', name: { kind: 'Name', value: 'total' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'passed' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'failed' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'errored' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'skipped' } },
                      {
                        kind: 'Field',
                        name: { kind: 'Name', value: 'byCategory' },
                        selectionSet: {
                          kind: 'SelectionSet',
                          selections: [
                            { kind: 'Field', name: { kind: 'Name', value: 'category' } },
                            { kind: 'Field', name: { kind: 'Name', value: 'total' } },
                            { kind: 'Field', name: { kind: 'Name', value: 'passed' } },
                            { kind: 'Field', name: { kind: 'Name', value: 'failed' } },
                            { kind: 'Field', name: { kind: 'Name', value: 'errored' } },
                            { kind: 'Field', name: { kind: 'Name', value: 'skipped' } },
                          ],
                        },
                      },
                    ],
                  },
                },
                {
                  kind: 'Field',
                  name: { kind: 'Name', value: 'view' },
                  selectionSet: {
                    kind: 'SelectionSet',
                    selections: [
                      {
                        kind: 'Field',
                        name: { kind: 'Name', value: 'rendering' },
                        selectionSet: {
                          kind: 'SelectionSet',
                          selections: [
                            {
                              kind: 'Field',
                              name: { kind: 'Name', value: 'rows' },
                              selectionSet: {
                                kind: 'SelectionSet',
                                selections: [
                                  { kind: 'Field', name: { kind: 'Name', value: 'elementId' } },
                                  { kind: 'Field', name: { kind: 'Name', value: 'elementQname' } },
                                  { kind: 'Field', name: { kind: 'Name', value: 'elementName' } },
                                  {
                                    kind: 'Field',
                                    name: { kind: 'Name', value: 'classification' },
                                  },
                                  { kind: 'Field', name: { kind: 'Name', value: 'balanceType' } },
                                  { kind: 'Field', name: { kind: 'Name', value: 'itemType' } },
                                  { kind: 'Field', name: { kind: 'Name', value: 'values' } },
                                  { kind: 'Field', name: { kind: 'Name', value: 'textValue' } },
                                  { kind: 'Field', name: { kind: 'Name', value: 'isSubtotal' } },
                                  { kind: 'Field', name: { kind: 'Name', value: 'depth' } },
                                ],
                              },
                            },
                            {
                              kind: 'Field',
                              name: { kind: 'Name', value: 'periods' },
                              selectionSet: {
                                kind: 'SelectionSet',
                                selections: [
                                  { kind: 'Field', name: { kind: 'Name', value: 'start' } },
                                  { kind: 'Field', name: { kind: 'Name', value: 'end' } },
                                  { kind: 'Field', name: { kind: 'Name', value: 'label' } },
                                  { kind: 'Field', name: { kind: 'Name', value: 'forecast' } },
                                ],
                              },
                            },
                            {
                              kind: 'Field',
                              name: { kind: 'Name', value: 'validation' },
                              selectionSet: {
                                kind: 'SelectionSet',
                                selections: [
                                  { kind: 'Field', name: { kind: 'Name', value: 'passed' } },
                                  { kind: 'Field', name: { kind: 'Name', value: 'checks' } },
                                  { kind: 'Field', name: { kind: 'Name', value: 'failures' } },
                                  { kind: 'Field', name: { kind: 'Name', value: 'warnings' } },
                                ],
                              },
                            },
                            { kind: 'Field', name: { kind: 'Name', value: 'unmappedCount' } },
                          ],
                        },
                      },
                      {
                        kind: 'Field',
                        name: { kind: 'Name', value: 'chart' },
                        selectionSet: {
                          kind: 'SelectionSet',
                          selections: [
                            {
                              kind: 'Field',
                              name: { kind: 'Name', value: 'panels' },
                              selectionSet: {
                                kind: 'SelectionSet',
                                selections: [
                                  { kind: 'Field', name: { kind: 'Name', value: 'label' } },
                                  { kind: 'Field', name: { kind: 'Name', value: 'itemType' } },
                                  { kind: 'Field', name: { kind: 'Name', value: 'kind' } },
                                  {
                                    kind: 'Field',
                                    name: { kind: 'Name', value: 'series' },
                                    selectionSet: {
                                      kind: 'SelectionSet',
                                      selections: [
                                        { kind: 'Field', name: { kind: 'Name', value: 'key' } },
                                        {
                                          kind: 'Field',
                                          name: { kind: 'Name', value: 'elementId' },
                                        },
                                        { kind: 'Field', name: { kind: 'Name', value: 'label' } },
                                      ],
                                    },
                                  },
                                ],
                              },
                            },
                          ],
                        },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  GetInformationBlockWindowedQuery,
  GetInformationBlockWindowedQueryVariables
>
export const ListInformationBlocksDocument = {
  kind: 'Document',
  definitions: [
    {
      kind: 'OperationDefinition',
      operation: 'query',
      name: { kind: 'Name', value: 'ListInformationBlocks' },
      variableDefinitions: [
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'blockType' } },
          type: { kind: 'NamedType', name: { kind: 'Name', value: 'String' } },
        },
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'category' } },
          type: { kind: 'NamedType', name: { kind: 'Name', value: 'String' } },
        },
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'limit' } },
          type: { kind: 'NamedType', name: { kind: 'Name', value: 'Int' } },
        },
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'offset' } },
          type: { kind: 'NamedType', name: { kind: 'Name', value: 'Int' } },
        },
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'scenarioId' } },
          type: { kind: 'NamedType', name: { kind: 'Name', value: 'String' } },
        },
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'entityId' } },
          type: { kind: 'NamedType', name: { kind: 'Name', value: 'String' } },
        },
      ],
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'informationBlocks' },
            arguments: [
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'blockType' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'blockType' } },
              },
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'category' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'category' } },
              },
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'limit' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'limit' } },
              },
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'offset' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'offset' } },
              },
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'scenarioId' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'scenarioId' } },
              },
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'entityId' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'entityId' } },
              },
            ],
            selectionSet: {
              kind: 'SelectionSet',
              selections: [
                { kind: 'Field', name: { kind: 'Name', value: 'id' } },
                { kind: 'Field', name: { kind: 'Name', value: 'blockType' } },
                { kind: 'Field', name: { kind: 'Name', value: 'name' } },
                { kind: 'Field', name: { kind: 'Name', value: 'displayName' } },
                { kind: 'Field', name: { kind: 'Name', value: 'category' } },
                { kind: 'Field', name: { kind: 'Name', value: 'taxonomyId' } },
                { kind: 'Field', name: { kind: 'Name', value: 'taxonomyName' } },
                { kind: 'Field', name: { kind: 'Name', value: 'entityId' } },
                {
                  kind: 'Field',
                  name: { kind: 'Name', value: 'informationModel' },
                  selectionSet: {
                    kind: 'SelectionSet',
                    selections: [
                      { kind: 'Field', name: { kind: 'Name', value: 'conceptArrangement' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'memberArrangement' } },
                    ],
                  },
                },
                {
                  kind: 'Field',
                  name: { kind: 'Name', value: 'artifact' },
                  selectionSet: {
                    kind: 'SelectionSet',
                    selections: [
                      { kind: 'Field', name: { kind: 'Name', value: 'topic' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'rendererNote' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'template' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'mechanics' } },
                    ],
                  },
                },
                {
                  kind: 'Field',
                  name: { kind: 'Name', value: 'elements' },
                  selectionSet: {
                    kind: 'SelectionSet',
                    selections: [
                      { kind: 'Field', name: { kind: 'Name', value: 'id' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'qname' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'name' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'code' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'elementType' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'isAbstract' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'isMonetary' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'balanceType' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'periodType' } },
                    ],
                  },
                },
                {
                  kind: 'Field',
                  name: { kind: 'Name', value: 'connections' },
                  selectionSet: {
                    kind: 'SelectionSet',
                    selections: [
                      { kind: 'Field', name: { kind: 'Name', value: 'id' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'fromElementId' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'toElementId' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'associationType' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'arcrole' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'orderValue' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'weight' } },
                    ],
                  },
                },
                {
                  kind: 'Field',
                  name: { kind: 'Name', value: 'facts' },
                  selectionSet: {
                    kind: 'SelectionSet',
                    selections: [
                      { kind: 'Field', name: { kind: 'Name', value: 'id' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'elementId' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'value' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'textValue' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'factType' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'contentType' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'periodStart' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'periodEnd' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'periodType' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'unit' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'factScope' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'factSetId' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'provenance' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'frozenAt' } },
                    ],
                  },
                },
                {
                  kind: 'Field',
                  name: { kind: 'Name', value: 'rules' },
                  selectionSet: {
                    kind: 'SelectionSet',
                    selections: [
                      { kind: 'Field', name: { kind: 'Name', value: 'id' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'ruleCategory' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'rulePattern' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'ruleCheckKind' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'ruleExpression' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'ruleMessage' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'ruleSeverity' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'ruleOrigin' } },
                      {
                        kind: 'Field',
                        name: { kind: 'Name', value: 'ruleTarget' },
                        selectionSet: {
                          kind: 'SelectionSet',
                          selections: [
                            { kind: 'Field', name: { kind: 'Name', value: 'targetKind' } },
                            { kind: 'Field', name: { kind: 'Name', value: 'targetRefId' } },
                          ],
                        },
                      },
                      {
                        kind: 'Field',
                        name: { kind: 'Name', value: 'ruleVariables' },
                        selectionSet: {
                          kind: 'SelectionSet',
                          selections: [
                            { kind: 'Field', name: { kind: 'Name', value: 'variableName' } },
                            { kind: 'Field', name: { kind: 'Name', value: 'variableQname' } },
                          ],
                        },
                      },
                    ],
                  },
                },
                {
                  kind: 'Field',
                  name: { kind: 'Name', value: 'factSet' },
                  selectionSet: {
                    kind: 'SelectionSet',
                    selections: [
                      { kind: 'Field', name: { kind: 'Name', value: 'id' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'structureId' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'periodStart' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'periodEnd' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'factsetType' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'entityId' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'reportId' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'scenarioId' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'provenance' } },
                    ],
                  },
                },
                {
                  kind: 'Field',
                  name: { kind: 'Name', value: 'verificationResults' },
                  selectionSet: {
                    kind: 'SelectionSet',
                    selections: [
                      { kind: 'Field', name: { kind: 'Name', value: 'id' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'ruleId' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'structureId' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'factSetId' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'status' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'message' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'periodStart' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'periodEnd' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'evaluatedAt' } },
                    ],
                  },
                },
                {
                  kind: 'Field',
                  name: { kind: 'Name', value: 'verificationSummary' },
                  selectionSet: {
                    kind: 'SelectionSet',
                    selections: [
                      { kind: 'Field', name: { kind: 'Name', value: 'total' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'passed' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'failed' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'errored' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'skipped' } },
                      {
                        kind: 'Field',
                        name: { kind: 'Name', value: 'byCategory' },
                        selectionSet: {
                          kind: 'SelectionSet',
                          selections: [
                            { kind: 'Field', name: { kind: 'Name', value: 'category' } },
                            { kind: 'Field', name: { kind: 'Name', value: 'total' } },
                            { kind: 'Field', name: { kind: 'Name', value: 'passed' } },
                            { kind: 'Field', name: { kind: 'Name', value: 'failed' } },
                            { kind: 'Field', name: { kind: 'Name', value: 'errored' } },
                            { kind: 'Field', name: { kind: 'Name', value: 'skipped' } },
                          ],
                        },
                      },
                    ],
                  },
                },
                {
                  kind: 'Field',
                  name: { kind: 'Name', value: 'view' },
                  selectionSet: {
                    kind: 'SelectionSet',
                    selections: [
                      {
                        kind: 'Field',
                        name: { kind: 'Name', value: 'rendering' },
                        selectionSet: {
                          kind: 'SelectionSet',
                          selections: [
                            {
                              kind: 'Field',
                              name: { kind: 'Name', value: 'rows' },
                              selectionSet: {
                                kind: 'SelectionSet',
                                selections: [
                                  { kind: 'Field', name: { kind: 'Name', value: 'elementId' } },
                                  { kind: 'Field', name: { kind: 'Name', value: 'elementQname' } },
                                  { kind: 'Field', name: { kind: 'Name', value: 'elementName' } },
                                  {
                                    kind: 'Field',
                                    name: { kind: 'Name', value: 'classification' },
                                  },
                                  { kind: 'Field', name: { kind: 'Name', value: 'balanceType' } },
                                  { kind: 'Field', name: { kind: 'Name', value: 'itemType' } },
                                  { kind: 'Field', name: { kind: 'Name', value: 'values' } },
                                  { kind: 'Field', name: { kind: 'Name', value: 'textValue' } },
                                  { kind: 'Field', name: { kind: 'Name', value: 'isSubtotal' } },
                                  { kind: 'Field', name: { kind: 'Name', value: 'depth' } },
                                ],
                              },
                            },
                            {
                              kind: 'Field',
                              name: { kind: 'Name', value: 'periods' },
                              selectionSet: {
                                kind: 'SelectionSet',
                                selections: [
                                  { kind: 'Field', name: { kind: 'Name', value: 'start' } },
                                  { kind: 'Field', name: { kind: 'Name', value: 'end' } },
                                  { kind: 'Field', name: { kind: 'Name', value: 'label' } },
                                  { kind: 'Field', name: { kind: 'Name', value: 'forecast' } },
                                ],
                              },
                            },
                            {
                              kind: 'Field',
                              name: { kind: 'Name', value: 'validation' },
                              selectionSet: {
                                kind: 'SelectionSet',
                                selections: [
                                  { kind: 'Field', name: { kind: 'Name', value: 'passed' } },
                                  { kind: 'Field', name: { kind: 'Name', value: 'checks' } },
                                  { kind: 'Field', name: { kind: 'Name', value: 'failures' } },
                                  { kind: 'Field', name: { kind: 'Name', value: 'warnings' } },
                                ],
                              },
                            },
                            { kind: 'Field', name: { kind: 'Name', value: 'unmappedCount' } },
                          ],
                        },
                      },
                      {
                        kind: 'Field',
                        name: { kind: 'Name', value: 'chart' },
                        selectionSet: {
                          kind: 'SelectionSet',
                          selections: [
                            {
                              kind: 'Field',
                              name: { kind: 'Name', value: 'panels' },
                              selectionSet: {
                                kind: 'SelectionSet',
                                selections: [
                                  { kind: 'Field', name: { kind: 'Name', value: 'label' } },
                                  { kind: 'Field', name: { kind: 'Name', value: 'itemType' } },
                                  { kind: 'Field', name: { kind: 'Name', value: 'kind' } },
                                  {
                                    kind: 'Field',
                                    name: { kind: 'Name', value: 'series' },
                                    selectionSet: {
                                      kind: 'SelectionSet',
                                      selections: [
                                        { kind: 'Field', name: { kind: 'Name', value: 'key' } },
                                        {
                                          kind: 'Field',
                                          name: { kind: 'Name', value: 'elementId' },
                                        },
                                        { kind: 'Field', name: { kind: 'Name', value: 'label' } },
                                      ],
                                    },
                                  },
                                ],
                              },
                            },
                          ],
                        },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<ListInformationBlocksQuery, ListInformationBlocksQueryVariables>
export const ListInformationBlockSummariesDocument = {
  kind: 'Document',
  definitions: [
    {
      kind: 'OperationDefinition',
      operation: 'query',
      name: { kind: 'Name', value: 'ListInformationBlockSummaries' },
      variableDefinitions: [
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'blockType' } },
          type: { kind: 'NamedType', name: { kind: 'Name', value: 'String' } },
        },
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'category' } },
          type: { kind: 'NamedType', name: { kind: 'Name', value: 'String' } },
        },
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'limit' } },
          type: { kind: 'NamedType', name: { kind: 'Name', value: 'Int' } },
        },
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'offset' } },
          type: { kind: 'NamedType', name: { kind: 'Name', value: 'Int' } },
        },
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'scenarioId' } },
          type: { kind: 'NamedType', name: { kind: 'Name', value: 'String' } },
        },
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'entityId' } },
          type: { kind: 'NamedType', name: { kind: 'Name', value: 'String' } },
        },
      ],
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'informationBlockSummaries' },
            arguments: [
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'blockType' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'blockType' } },
              },
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'category' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'category' } },
              },
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'limit' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'limit' } },
              },
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'offset' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'offset' } },
              },
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'scenarioId' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'scenarioId' } },
              },
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'entityId' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'entityId' } },
              },
            ],
            selectionSet: {
              kind: 'SelectionSet',
              selections: [
                { kind: 'Field', name: { kind: 'Name', value: 'id' } },
                { kind: 'Field', name: { kind: 'Name', value: 'blockType' } },
                { kind: 'Field', name: { kind: 'Name', value: 'name' } },
                { kind: 'Field', name: { kind: 'Name', value: 'displayName' } },
                { kind: 'Field', name: { kind: 'Name', value: 'category' } },
                { kind: 'Field', name: { kind: 'Name', value: 'taxonomyId' } },
                { kind: 'Field', name: { kind: 'Name', value: 'taxonomyName' } },
                { kind: 'Field', name: { kind: 'Name', value: 'entityId' } },
                { kind: 'Field', name: { kind: 'Name', value: 'factCount' } },
                { kind: 'Field', name: { kind: 'Name', value: 'connectionCount' } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ListInformationBlockSummariesQuery,
  ListInformationBlockSummariesQueryVariables
>
export const ListLedgerJournalEntriesDocument = {
  kind: 'Document',
  definitions: [
    {
      kind: 'OperationDefinition',
      operation: 'query',
      name: { kind: 'Name', value: 'ListLedgerJournalEntries' },
      variableDefinitions: [
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'startDate' } },
          type: { kind: 'NamedType', name: { kind: 'Name', value: 'Date' } },
        },
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'endDate' } },
          type: { kind: 'NamedType', name: { kind: 'Name', value: 'Date' } },
        },
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'status' } },
          type: { kind: 'NamedType', name: { kind: 'Name', value: 'String' } },
        },
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'type' } },
          type: { kind: 'NamedType', name: { kind: 'Name', value: 'String' } },
        },
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'provenance' } },
          type: { kind: 'NamedType', name: { kind: 'Name', value: 'String' } },
        },
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'transactionId' } },
          type: { kind: 'NamedType', name: { kind: 'Name', value: 'String' } },
        },
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'limit' } },
          type: {
            kind: 'NonNullType',
            type: { kind: 'NamedType', name: { kind: 'Name', value: 'Int' } },
          },
          defaultValue: { kind: 'IntValue', value: '100' },
        },
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'offset' } },
          type: {
            kind: 'NonNullType',
            type: { kind: 'NamedType', name: { kind: 'Name', value: 'Int' } },
          },
          defaultValue: { kind: 'IntValue', value: '0' },
        },
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'entityId' } },
          type: { kind: 'NamedType', name: { kind: 'Name', value: 'String' } },
        },
      ],
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'journalEntries' },
            arguments: [
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'startDate' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'startDate' } },
              },
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'endDate' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'endDate' } },
              },
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'status' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'status' } },
              },
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'type' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'type' } },
              },
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'provenance' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'provenance' } },
              },
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'transactionId' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'transactionId' } },
              },
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'limit' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'limit' } },
              },
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'offset' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'offset' } },
              },
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'entityId' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'entityId' } },
              },
            ],
            selectionSet: {
              kind: 'SelectionSet',
              selections: [
                {
                  kind: 'Field',
                  name: { kind: 'Name', value: 'entries' },
                  selectionSet: {
                    kind: 'SelectionSet',
                    selections: [
                      { kind: 'Field', name: { kind: 'Name', value: 'id' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'number' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'transactionId' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'type' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'status' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'postingDate' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'memo' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'provenance' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'sourceStructureId' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'sourceStructureName' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'triggeredByEventId' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'triggeredByEventType' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'reversalOf' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'postedAt' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'totalDebit' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'totalCredit' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'balanced' } },
                      {
                        kind: 'Field',
                        name: { kind: 'Name', value: 'lineItems' },
                        selectionSet: {
                          kind: 'SelectionSet',
                          selections: [
                            { kind: 'Field', name: { kind: 'Name', value: 'id' } },
                            { kind: 'Field', name: { kind: 'Name', value: 'accountId' } },
                            { kind: 'Field', name: { kind: 'Name', value: 'accountName' } },
                            { kind: 'Field', name: { kind: 'Name', value: 'accountCode' } },
                            { kind: 'Field', name: { kind: 'Name', value: 'debitAmount' } },
                            { kind: 'Field', name: { kind: 'Name', value: 'creditAmount' } },
                            { kind: 'Field', name: { kind: 'Name', value: 'description' } },
                            { kind: 'Field', name: { kind: 'Name', value: 'lineOrder' } },
                            { kind: 'Field', name: { kind: 'Name', value: 'flowQname' } },
                            {
                              kind: 'Field',
                              name: { kind: 'Name', value: 'dimensions' },
                              selectionSet: {
                                kind: 'SelectionSet',
                                selections: [
                                  { kind: 'Field', name: { kind: 'Name', value: 'id' } },
                                  { kind: 'Field', name: { kind: 'Name', value: 'dimensionType' } },
                                  { kind: 'Field', name: { kind: 'Name', value: 'name' } },
                                ],
                              },
                            },
                          ],
                        },
                      },
                    ],
                  },
                },
                {
                  kind: 'Field',
                  name: { kind: 'Name', value: 'pagination' },
                  selectionSet: {
                    kind: 'SelectionSet',
                    selections: [
                      { kind: 'Field', name: { kind: 'Name', value: 'total' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'limit' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'offset' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'hasMore' } },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<ListLedgerJournalEntriesQuery, ListLedgerJournalEntriesQueryVariables>
export const GetLedgerMappedTrialBalanceDocument = {
  kind: 'Document',
  definitions: [
    {
      kind: 'OperationDefinition',
      operation: 'query',
      name: { kind: 'Name', value: 'GetLedgerMappedTrialBalance' },
      variableDefinitions: [
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'mappingId' } },
          type: {
            kind: 'NonNullType',
            type: { kind: 'NamedType', name: { kind: 'Name', value: 'String' } },
          },
        },
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'startDate' } },
          type: { kind: 'NamedType', name: { kind: 'Name', value: 'Date' } },
        },
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'endDate' } },
          type: { kind: 'NamedType', name: { kind: 'Name', value: 'Date' } },
        },
      ],
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'mappedTrialBalance' },
            arguments: [
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'mappingId' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'mappingId' } },
              },
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'startDate' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'startDate' } },
              },
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'endDate' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'endDate' } },
              },
            ],
            selectionSet: {
              kind: 'SelectionSet',
              selections: [
                { kind: 'Field', name: { kind: 'Name', value: 'mappingId' } },
                { kind: 'Field', name: { kind: 'Name', value: 'totalDebits' } },
                { kind: 'Field', name: { kind: 'Name', value: 'totalCredits' } },
                {
                  kind: 'Field',
                  name: { kind: 'Name', value: 'rows' },
                  selectionSet: {
                    kind: 'SelectionSet',
                    selections: [
                      { kind: 'Field', name: { kind: 'Name', value: 'reportingElementId' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'qname' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'reportingName' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'trait' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'balanceType' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'totalDebits' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'totalCredits' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'netBalance' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'partOf' } },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  GetLedgerMappedTrialBalanceQuery,
  GetLedgerMappedTrialBalanceQueryVariables
>
export const GetLedgerMappingDocument = {
  kind: 'Document',
  definitions: [
    {
      kind: 'OperationDefinition',
      operation: 'query',
      name: { kind: 'Name', value: 'GetLedgerMapping' },
      variableDefinitions: [
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'mappingId' } },
          type: {
            kind: 'NonNullType',
            type: { kind: 'NamedType', name: { kind: 'Name', value: 'String' } },
          },
        },
      ],
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'mapping' },
            arguments: [
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'mappingId' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'mappingId' } },
              },
            ],
            selectionSet: {
              kind: 'SelectionSet',
              selections: [
                { kind: 'Field', name: { kind: 'Name', value: 'id' } },
                { kind: 'Field', name: { kind: 'Name', value: 'name' } },
                { kind: 'Field', name: { kind: 'Name', value: 'blockType' } },
                { kind: 'Field', name: { kind: 'Name', value: 'taxonomyId' } },
                { kind: 'Field', name: { kind: 'Name', value: 'totalAssociations' } },
                {
                  kind: 'Field',
                  name: { kind: 'Name', value: 'associations' },
                  selectionSet: {
                    kind: 'SelectionSet',
                    selections: [
                      { kind: 'Field', name: { kind: 'Name', value: 'id' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'structureId' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'fromElementId' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'fromElementName' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'fromElementQname' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'toElementId' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'toElementName' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'toElementQname' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'associationType' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'orderValue' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'weight' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'confidence' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'suggestedBy' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'approvedBy' } },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<GetLedgerMappingQuery, GetLedgerMappingQueryVariables>
export const MappingCandidatesDocument = {
  kind: 'Document',
  definitions: [
    {
      kind: 'OperationDefinition',
      operation: 'query',
      name: { kind: 'Name', value: 'MappingCandidates' },
      variableDefinitions: [
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'classification' } },
          type: {
            kind: 'NonNullType',
            type: { kind: 'NamedType', name: { kind: 'Name', value: 'String' } },
          },
        },
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'entityId' } },
          type: { kind: 'NamedType', name: { kind: 'Name', value: 'String' } },
        },
      ],
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'mappingCandidates' },
            arguments: [
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'classification' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'classification' } },
              },
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'entityId' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'entityId' } },
              },
            ],
            selectionSet: {
              kind: 'SelectionSet',
              selections: [
                { kind: 'Field', name: { kind: 'Name', value: 'id' } },
                { kind: 'Field', name: { kind: 'Name', value: 'name' } },
                { kind: 'Field', name: { kind: 'Name', value: 'qname' } },
                { kind: 'Field', name: { kind: 'Name', value: 'trait' } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<MappingCandidatesQuery, MappingCandidatesQueryVariables>
export const GetLedgerMappingCoverageDocument = {
  kind: 'Document',
  definitions: [
    {
      kind: 'OperationDefinition',
      operation: 'query',
      name: { kind: 'Name', value: 'GetLedgerMappingCoverage' },
      variableDefinitions: [
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'mappingId' } },
          type: {
            kind: 'NonNullType',
            type: { kind: 'NamedType', name: { kind: 'Name', value: 'String' } },
          },
        },
      ],
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'mappingCoverage' },
            arguments: [
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'mappingId' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'mappingId' } },
              },
            ],
            selectionSet: {
              kind: 'SelectionSet',
              selections: [
                { kind: 'Field', name: { kind: 'Name', value: 'mappingId' } },
                { kind: 'Field', name: { kind: 'Name', value: 'totalCoaElements' } },
                { kind: 'Field', name: { kind: 'Name', value: 'mappedCount' } },
                { kind: 'Field', name: { kind: 'Name', value: 'unmappedCount' } },
                { kind: 'Field', name: { kind: 'Name', value: 'coveragePercent' } },
                { kind: 'Field', name: { kind: 'Name', value: 'highConfidence' } },
                { kind: 'Field', name: { kind: 'Name', value: 'mediumConfidence' } },
                { kind: 'Field', name: { kind: 'Name', value: 'lowConfidence' } },
                { kind: 'Field', name: { kind: 'Name', value: 'unreachableCount' } },
                {
                  kind: 'Field',
                  name: { kind: 'Name', value: 'unreachable' },
                  selectionSet: {
                    kind: 'SelectionSet',
                    selections: [
                      { kind: 'Field', name: { kind: 'Name', value: 'coaElementId' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'coaQname' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'coaCode' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'coaName' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'targetElementId' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'targetQname' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'targetName' } },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<GetLedgerMappingCoverageQuery, GetLedgerMappingCoverageQueryVariables>
export const ListLedgerMappingsDocument = {
  kind: 'Document',
  definitions: [
    {
      kind: 'OperationDefinition',
      operation: 'query',
      name: { kind: 'Name', value: 'ListLedgerMappings' },
      variableDefinitions: [
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'entityId' } },
          type: { kind: 'NamedType', name: { kind: 'Name', value: 'String' } },
        },
      ],
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'mappings' },
            arguments: [
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'entityId' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'entityId' } },
              },
            ],
            selectionSet: {
              kind: 'SelectionSet',
              selections: [
                {
                  kind: 'Field',
                  name: { kind: 'Name', value: 'structures' },
                  selectionSet: {
                    kind: 'SelectionSet',
                    selections: [
                      { kind: 'Field', name: { kind: 'Name', value: 'id' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'name' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'description' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'blockType' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'taxonomyId' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'isActive' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'framework' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'entityId' } },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<ListLedgerMappingsQuery, ListLedgerMappingsQueryVariables>
export const GetLedgerPeriodCloseStatusDocument = {
  kind: 'Document',
  definitions: [
    {
      kind: 'OperationDefinition',
      operation: 'query',
      name: { kind: 'Name', value: 'GetLedgerPeriodCloseStatus' },
      variableDefinitions: [
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'periodStart' } },
          type: {
            kind: 'NonNullType',
            type: { kind: 'NamedType', name: { kind: 'Name', value: 'Date' } },
          },
        },
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'periodEnd' } },
          type: {
            kind: 'NonNullType',
            type: { kind: 'NamedType', name: { kind: 'Name', value: 'Date' } },
          },
        },
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'entityId' } },
          type: { kind: 'NamedType', name: { kind: 'Name', value: 'String' } },
        },
      ],
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'periodCloseStatus' },
            arguments: [
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'periodStart' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'periodStart' } },
              },
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'periodEnd' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'periodEnd' } },
              },
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'entityId' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'entityId' } },
              },
            ],
            selectionSet: {
              kind: 'SelectionSet',
              selections: [
                { kind: 'Field', name: { kind: 'Name', value: 'fiscalPeriodStart' } },
                { kind: 'Field', name: { kind: 'Name', value: 'fiscalPeriodEnd' } },
                { kind: 'Field', name: { kind: 'Name', value: 'periodStatus' } },
                { kind: 'Field', name: { kind: 'Name', value: 'totalDraft' } },
                { kind: 'Field', name: { kind: 'Name', value: 'totalPosted' } },
                {
                  kind: 'Field',
                  name: { kind: 'Name', value: 'schedules' },
                  selectionSet: {
                    kind: 'SelectionSet',
                    selections: [
                      { kind: 'Field', name: { kind: 'Name', value: 'structureId' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'structureName' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'amount' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'status' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'entryId' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'reversalEntryId' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'reversalStatus' } },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  GetLedgerPeriodCloseStatusQuery,
  GetLedgerPeriodCloseStatusQueryVariables
>
export const GetLedgerPeriodDraftsDocument = {
  kind: 'Document',
  definitions: [
    {
      kind: 'OperationDefinition',
      operation: 'query',
      name: { kind: 'Name', value: 'GetLedgerPeriodDrafts' },
      variableDefinitions: [
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'period' } },
          type: {
            kind: 'NonNullType',
            type: { kind: 'NamedType', name: { kind: 'Name', value: 'String' } },
          },
        },
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'entityId' } },
          type: { kind: 'NamedType', name: { kind: 'Name', value: 'String' } },
        },
      ],
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'periodDrafts' },
            arguments: [
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'period' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'period' } },
              },
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'entityId' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'entityId' } },
              },
            ],
            selectionSet: {
              kind: 'SelectionSet',
              selections: [
                { kind: 'Field', name: { kind: 'Name', value: 'period' } },
                { kind: 'Field', name: { kind: 'Name', value: 'periodStart' } },
                { kind: 'Field', name: { kind: 'Name', value: 'periodEnd' } },
                { kind: 'Field', name: { kind: 'Name', value: 'draftCount' } },
                { kind: 'Field', name: { kind: 'Name', value: 'totalDebit' } },
                { kind: 'Field', name: { kind: 'Name', value: 'totalCredit' } },
                { kind: 'Field', name: { kind: 'Name', value: 'allBalanced' } },
                { kind: 'Field', name: { kind: 'Name', value: 'qbWritebackConnectionId' } },
                { kind: 'Field', name: { kind: 'Name', value: 'qbWritePolicy' } },
                { kind: 'Field', name: { kind: 'Name', value: 'qbPublishCount' } },
                { kind: 'Field', name: { kind: 'Name', value: 'localOnlyCount' } },
                {
                  kind: 'Field',
                  name: { kind: 'Name', value: 'drafts' },
                  selectionSet: {
                    kind: 'SelectionSet',
                    selections: [
                      { kind: 'Field', name: { kind: 'Name', value: 'entryId' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'postingDate' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'type' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'memo' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'provenance' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'sourceStructureId' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'sourceStructureName' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'totalDebit' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'totalCredit' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'balanced' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'willPublishToQb' } },
                      {
                        kind: 'Field',
                        name: { kind: 'Name', value: 'lineItems' },
                        selectionSet: {
                          kind: 'SelectionSet',
                          selections: [
                            { kind: 'Field', name: { kind: 'Name', value: 'lineItemId' } },
                            { kind: 'Field', name: { kind: 'Name', value: 'elementId' } },
                            { kind: 'Field', name: { kind: 'Name', value: 'elementCode' } },
                            { kind: 'Field', name: { kind: 'Name', value: 'elementName' } },
                            { kind: 'Field', name: { kind: 'Name', value: 'debitAmount' } },
                            { kind: 'Field', name: { kind: 'Name', value: 'creditAmount' } },
                            { kind: 'Field', name: { kind: 'Name', value: 'description' } },
                          ],
                        },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<GetLedgerPeriodDraftsQuery, GetLedgerPeriodDraftsQueryVariables>
export const GetLedgerPublishListDocument = {
  kind: 'Document',
  definitions: [
    {
      kind: 'OperationDefinition',
      operation: 'query',
      name: { kind: 'Name', value: 'GetLedgerPublishList' },
      variableDefinitions: [
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'listId' } },
          type: {
            kind: 'NonNullType',
            type: { kind: 'NamedType', name: { kind: 'Name', value: 'String' } },
          },
        },
      ],
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'publishList' },
            arguments: [
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'listId' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'listId' } },
              },
            ],
            selectionSet: {
              kind: 'SelectionSet',
              selections: [
                { kind: 'Field', name: { kind: 'Name', value: 'id' } },
                { kind: 'Field', name: { kind: 'Name', value: 'name' } },
                { kind: 'Field', name: { kind: 'Name', value: 'description' } },
                { kind: 'Field', name: { kind: 'Name', value: 'memberCount' } },
                { kind: 'Field', name: { kind: 'Name', value: 'createdBy' } },
                { kind: 'Field', name: { kind: 'Name', value: 'createdAt' } },
                { kind: 'Field', name: { kind: 'Name', value: 'updatedAt' } },
                {
                  kind: 'Field',
                  name: { kind: 'Name', value: 'members' },
                  selectionSet: {
                    kind: 'SelectionSet',
                    selections: [
                      { kind: 'Field', name: { kind: 'Name', value: 'id' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'targetGraphId' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'targetGraphName' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'targetOrgName' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'addedBy' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'addedAt' } },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<GetLedgerPublishListQuery, GetLedgerPublishListQueryVariables>
export const ListLedgerPublishListsDocument = {
  kind: 'Document',
  definitions: [
    {
      kind: 'OperationDefinition',
      operation: 'query',
      name: { kind: 'Name', value: 'ListLedgerPublishLists' },
      variableDefinitions: [
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'limit' } },
          type: {
            kind: 'NonNullType',
            type: { kind: 'NamedType', name: { kind: 'Name', value: 'Int' } },
          },
          defaultValue: { kind: 'IntValue', value: '100' },
        },
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'offset' } },
          type: {
            kind: 'NonNullType',
            type: { kind: 'NamedType', name: { kind: 'Name', value: 'Int' } },
          },
          defaultValue: { kind: 'IntValue', value: '0' },
        },
      ],
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'publishLists' },
            arguments: [
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'limit' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'limit' } },
              },
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'offset' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'offset' } },
              },
            ],
            selectionSet: {
              kind: 'SelectionSet',
              selections: [
                {
                  kind: 'Field',
                  name: { kind: 'Name', value: 'publishLists' },
                  selectionSet: {
                    kind: 'SelectionSet',
                    selections: [
                      { kind: 'Field', name: { kind: 'Name', value: 'id' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'name' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'description' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'memberCount' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'createdBy' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'createdAt' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'updatedAt' } },
                    ],
                  },
                },
                {
                  kind: 'Field',
                  name: { kind: 'Name', value: 'pagination' },
                  selectionSet: {
                    kind: 'SelectionSet',
                    selections: [
                      { kind: 'Field', name: { kind: 'Name', value: 'total' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'limit' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'offset' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'hasMore' } },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<ListLedgerPublishListsQuery, ListLedgerPublishListsQueryVariables>
export const ListLedgerReconciliationsDocument = {
  kind: 'Document',
  definitions: [
    {
      kind: 'OperationDefinition',
      operation: 'query',
      name: { kind: 'Name', value: 'ListLedgerReconciliations' },
      variableDefinitions: [
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'period' } },
          type: {
            kind: 'NonNullType',
            type: { kind: 'NamedType', name: { kind: 'Name', value: 'String' } },
          },
        },
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'entityId' } },
          type: { kind: 'NamedType', name: { kind: 'Name', value: 'String' } },
        },
      ],
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'reconciliations' },
            arguments: [
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'period' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'period' } },
              },
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'entityId' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'entityId' } },
              },
            ],
            selectionSet: {
              kind: 'SelectionSet',
              selections: [
                { kind: 'Field', name: { kind: 'Name', value: 'period' } },
                { kind: 'Field', name: { kind: 'Name', value: 'asOf' } },
                { kind: 'Field', name: { kind: 'Name', value: 'notes' } },
                {
                  kind: 'Field',
                  name: { kind: 'Name', value: 'reconciliations' },
                  selectionSet: {
                    kind: 'SelectionSet',
                    selections: [
                      { kind: 'Field', name: { kind: 'Name', value: 'structureId' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'name' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'scope' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'method' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'elementId' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'requiredForClose' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'materiality' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'statementCycle' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'period' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'asOf' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'status' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'unreconciledDifference' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'accountsCompared' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'accountsDifferent' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'ledgerBalance' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'independentBalance' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'balanceAsOf' } },
                      {
                        kind: 'Field',
                        name: { kind: 'Name', value: 'components' },
                        selectionSet: {
                          kind: 'SelectionSet',
                          selections: [
                            { kind: 'Field', name: { kind: 'Name', value: 'name' } },
                            { kind: 'Field', name: { kind: 'Name', value: 'amount' } },
                            { kind: 'Field', name: { kind: 'Name', value: 'kind' } },
                            { kind: 'Field', name: { kind: 'Name', value: 'postingDate' } },
                            { kind: 'Field', name: { kind: 'Name', value: 'entryId' } },
                            { kind: 'Field', name: { kind: 'Name', value: 'structureId' } },
                            { kind: 'Field', name: { kind: 'Name', value: 'eventId' } },
                            { kind: 'Field', name: { kind: 'Name', value: 'documentId' } },
                            { kind: 'Field', name: { kind: 'Name', value: 'note' } },
                          ],
                        },
                      },
                      {
                        kind: 'Field',
                        name: { kind: 'Name', value: 'rollForward' },
                        selectionSet: {
                          kind: 'SelectionSet',
                          selections: [
                            { kind: 'Field', name: { kind: 'Name', value: 'statementAsOf' } },
                            { kind: 'Field', name: { kind: 'Name', value: 'through' } },
                            { kind: 'Field', name: { kind: 'Name', value: 'bankLines' } },
                            { kind: 'Field', name: { kind: 'Name', value: 'bankActivity' } },
                            { kind: 'Field', name: { kind: 'Name', value: 'bankBalance' } },
                            { kind: 'Field', name: { kind: 'Name', value: 'ledgerBalance' } },
                            { kind: 'Field', name: { kind: 'Name', value: 'outstanding' } },
                            { kind: 'Field', name: { kind: 'Name', value: 'feedBalance' } },
                            { kind: 'Field', name: { kind: 'Name', value: 'feedBalanceReadOn' } },
                          ],
                        },
                      },
                      { kind: 'Field', name: { kind: 'Name', value: 'source' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'comparedAt' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'factSetId' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'comparedBy' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'comparedVia' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'reviewRequired' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'separateReviewer' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'reviewedBy' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'reviewedAt' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'selfReviewed' } },
                      {
                        kind: 'Field',
                        name: { kind: 'Name', value: 'differences' },
                        selectionSet: {
                          kind: 'SelectionSet',
                          selections: [
                            { kind: 'Field', name: { kind: 'Name', value: 'elementId' } },
                            { kind: 'Field', name: { kind: 'Name', value: 'accountCode' } },
                            { kind: 'Field', name: { kind: 'Name', value: 'accountName' } },
                            { kind: 'Field', name: { kind: 'Name', value: 'sourceAccountId' } },
                            { kind: 'Field', name: { kind: 'Name', value: 'statement' } },
                            { kind: 'Field', name: { kind: 'Name', value: 'ledgerBalance' } },
                            { kind: 'Field', name: { kind: 'Name', value: 'independentBalance' } },
                            { kind: 'Field', name: { kind: 'Name', value: 'difference' } },
                            { kind: 'Field', name: { kind: 'Name', value: 'status' } },
                            { kind: 'Field', name: { kind: 'Name', value: 'asOf' } },
                            {
                              kind: 'Field',
                              name: { kind: 'Name', value: 'components' },
                              selectionSet: {
                                kind: 'SelectionSet',
                                selections: [
                                  { kind: 'Field', name: { kind: 'Name', value: 'name' } },
                                  { kind: 'Field', name: { kind: 'Name', value: 'amount' } },
                                  { kind: 'Field', name: { kind: 'Name', value: 'kind' } },
                                  { kind: 'Field', name: { kind: 'Name', value: 'postingDate' } },
                                  { kind: 'Field', name: { kind: 'Name', value: 'entryId' } },
                                  { kind: 'Field', name: { kind: 'Name', value: 'structureId' } },
                                  { kind: 'Field', name: { kind: 'Name', value: 'eventId' } },
                                  { kind: 'Field', name: { kind: 'Name', value: 'documentId' } },
                                  { kind: 'Field', name: { kind: 'Name', value: 'note' } },
                                ],
                              },
                            },
                            {
                              kind: 'Field',
                              name: { kind: 'Name', value: 'rollForward' },
                              selectionSet: {
                                kind: 'SelectionSet',
                                selections: [
                                  { kind: 'Field', name: { kind: 'Name', value: 'statementAsOf' } },
                                  { kind: 'Field', name: { kind: 'Name', value: 'through' } },
                                  { kind: 'Field', name: { kind: 'Name', value: 'bankLines' } },
                                  { kind: 'Field', name: { kind: 'Name', value: 'bankActivity' } },
                                  { kind: 'Field', name: { kind: 'Name', value: 'bankBalance' } },
                                  { kind: 'Field', name: { kind: 'Name', value: 'ledgerBalance' } },
                                  { kind: 'Field', name: { kind: 'Name', value: 'outstanding' } },
                                  { kind: 'Field', name: { kind: 'Name', value: 'feedBalance' } },
                                  {
                                    kind: 'Field',
                                    name: { kind: 'Name', value: 'feedBalanceReadOn' },
                                  },
                                ],
                              },
                            },
                          ],
                        },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ListLedgerReconciliationsQuery,
  ListLedgerReconciliationsQueryVariables
>
export const GetLedgerReportDocument = {
  kind: 'Document',
  definitions: [
    {
      kind: 'OperationDefinition',
      operation: 'query',
      name: { kind: 'Name', value: 'GetLedgerReport' },
      variableDefinitions: [
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'reportId' } },
          type: {
            kind: 'NonNullType',
            type: { kind: 'NamedType', name: { kind: 'Name', value: 'String' } },
          },
        },
      ],
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'report' },
            arguments: [
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'reportId' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'reportId' } },
              },
            ],
            selectionSet: {
              kind: 'SelectionSet',
              selections: [
                { kind: 'Field', name: { kind: 'Name', value: 'id' } },
                { kind: 'Field', name: { kind: 'Name', value: 'name' } },
                { kind: 'Field', name: { kind: 'Name', value: 'entityId' } },
                { kind: 'Field', name: { kind: 'Name', value: 'taxonomyId' } },
                { kind: 'Field', name: { kind: 'Name', value: 'generationStatus' } },
                { kind: 'Field', name: { kind: 'Name', value: 'periodType' } },
                { kind: 'Field', name: { kind: 'Name', value: 'periodStart' } },
                { kind: 'Field', name: { kind: 'Name', value: 'periodEnd' } },
                { kind: 'Field', name: { kind: 'Name', value: 'comparative' } },
                { kind: 'Field', name: { kind: 'Name', value: 'mappingId' } },
                { kind: 'Field', name: { kind: 'Name', value: 'aiGenerated' } },
                { kind: 'Field', name: { kind: 'Name', value: 'createdAt' } },
                { kind: 'Field', name: { kind: 'Name', value: 'lastGenerated' } },
                { kind: 'Field', name: { kind: 'Name', value: 'entityName' } },
                { kind: 'Field', name: { kind: 'Name', value: 'sourceGraphId' } },
                { kind: 'Field', name: { kind: 'Name', value: 'sourceReportId' } },
                { kind: 'Field', name: { kind: 'Name', value: 'sharedAt' } },
                { kind: 'Field', name: { kind: 'Name', value: 'origin' } },
                {
                  kind: 'Field',
                  name: { kind: 'Name', value: 'periods' },
                  selectionSet: {
                    kind: 'SelectionSet',
                    selections: [
                      { kind: 'Field', name: { kind: 'Name', value: 'start' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'end' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'label' } },
                    ],
                  },
                },
                {
                  kind: 'Field',
                  name: { kind: 'Name', value: 'structures' },
                  selectionSet: {
                    kind: 'SelectionSet',
                    selections: [
                      { kind: 'Field', name: { kind: 'Name', value: 'id' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'name' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'blockType' } },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<GetLedgerReportQuery, GetLedgerReportQueryVariables>
export const GetLedgerReportDownloadUrlDocument = {
  kind: 'Document',
  definitions: [
    {
      kind: 'OperationDefinition',
      operation: 'query',
      name: { kind: 'Name', value: 'GetLedgerReportDownloadUrl' },
      variableDefinitions: [
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'reportId' } },
          type: {
            kind: 'NonNullType',
            type: { kind: 'NamedType', name: { kind: 'Name', value: 'String' } },
          },
        },
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'format' } },
          type: { kind: 'NamedType', name: { kind: 'Name', value: 'ReportDownloadFormat' } },
          defaultValue: { kind: 'EnumValue', value: 'TAVI' },
        },
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'expiresIn' } },
          type: { kind: 'NamedType', name: { kind: 'Name', value: 'Int' } },
          defaultValue: { kind: 'IntValue', value: '300' },
        },
      ],
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'reportDownloadUrl' },
            arguments: [
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'reportId' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'reportId' } },
              },
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'format' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'format' } },
              },
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'expiresIn' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'expiresIn' } },
              },
            ],
            selectionSet: {
              kind: 'SelectionSet',
              selections: [
                { kind: 'Field', name: { kind: 'Name', value: 'downloadUrl' } },
                { kind: 'Field', name: { kind: 'Name', value: 'expiresAt' } },
                { kind: 'Field', name: { kind: 'Name', value: 'contentType' } },
                { kind: 'Field', name: { kind: 'Name', value: 'format' } },
                { kind: 'Field', name: { kind: 'Name', value: 'generationCount' } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  GetLedgerReportDownloadUrlQuery,
  GetLedgerReportDownloadUrlQueryVariables
>
export const GetLedgerReportPackageDocument = {
  kind: 'Document',
  definitions: [
    {
      kind: 'OperationDefinition',
      operation: 'query',
      name: { kind: 'Name', value: 'GetLedgerReportPackage' },
      variableDefinitions: [
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'reportId' } },
          type: {
            kind: 'NonNullType',
            type: { kind: 'NamedType', name: { kind: 'Name', value: 'String' } },
          },
        },
      ],
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'reportPackage' },
            arguments: [
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'reportId' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'reportId' } },
              },
            ],
            selectionSet: {
              kind: 'SelectionSet',
              selections: [
                { kind: 'Field', name: { kind: 'Name', value: 'id' } },
                { kind: 'Field', name: { kind: 'Name', value: 'name' } },
                { kind: 'Field', name: { kind: 'Name', value: 'description' } },
                { kind: 'Field', name: { kind: 'Name', value: 'taxonomyId' } },
                { kind: 'Field', name: { kind: 'Name', value: 'periodType' } },
                { kind: 'Field', name: { kind: 'Name', value: 'periodStart' } },
                { kind: 'Field', name: { kind: 'Name', value: 'periodEnd' } },
                { kind: 'Field', name: { kind: 'Name', value: 'generationStatus' } },
                { kind: 'Field', name: { kind: 'Name', value: 'lastGenerated' } },
                { kind: 'Field', name: { kind: 'Name', value: 'filingStatus' } },
                { kind: 'Field', name: { kind: 'Name', value: 'filedAt' } },
                { kind: 'Field', name: { kind: 'Name', value: 'filedBy' } },
                { kind: 'Field', name: { kind: 'Name', value: 'supersedesId' } },
                { kind: 'Field', name: { kind: 'Name', value: 'supersededById' } },
                { kind: 'Field', name: { kind: 'Name', value: 'sourceGraphId' } },
                { kind: 'Field', name: { kind: 'Name', value: 'sourceReportId' } },
                { kind: 'Field', name: { kind: 'Name', value: 'sharedAt' } },
                { kind: 'Field', name: { kind: 'Name', value: 'origin' } },
                { kind: 'Field', name: { kind: 'Name', value: 'entityName' } },
                { kind: 'Field', name: { kind: 'Name', value: 'aiGenerated' } },
                { kind: 'Field', name: { kind: 'Name', value: 'createdAt' } },
                { kind: 'Field', name: { kind: 'Name', value: 'createdBy' } },
                {
                  kind: 'Field',
                  name: { kind: 'Name', value: 'items' },
                  selectionSet: {
                    kind: 'SelectionSet',
                    selections: [
                      { kind: 'Field', name: { kind: 'Name', value: 'factSetId' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'structureId' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'displayOrder' } },
                      {
                        kind: 'Field',
                        name: { kind: 'Name', value: 'block' },
                        selectionSet: {
                          kind: 'SelectionSet',
                          selections: [
                            { kind: 'Field', name: { kind: 'Name', value: 'id' } },
                            { kind: 'Field', name: { kind: 'Name', value: 'blockType' } },
                            { kind: 'Field', name: { kind: 'Name', value: 'name' } },
                            { kind: 'Field', name: { kind: 'Name', value: 'displayName' } },
                            { kind: 'Field', name: { kind: 'Name', value: 'category' } },
                            { kind: 'Field', name: { kind: 'Name', value: 'taxonomyId' } },
                            { kind: 'Field', name: { kind: 'Name', value: 'taxonomyName' } },
                            { kind: 'Field', name: { kind: 'Name', value: 'entityId' } },
                            {
                              kind: 'Field',
                              name: { kind: 'Name', value: 'informationModel' },
                              selectionSet: {
                                kind: 'SelectionSet',
                                selections: [
                                  {
                                    kind: 'Field',
                                    name: { kind: 'Name', value: 'conceptArrangement' },
                                  },
                                  {
                                    kind: 'Field',
                                    name: { kind: 'Name', value: 'memberArrangement' },
                                  },
                                ],
                              },
                            },
                            {
                              kind: 'Field',
                              name: { kind: 'Name', value: 'artifact' },
                              selectionSet: {
                                kind: 'SelectionSet',
                                selections: [
                                  { kind: 'Field', name: { kind: 'Name', value: 'topic' } },
                                  { kind: 'Field', name: { kind: 'Name', value: 'rendererNote' } },
                                  { kind: 'Field', name: { kind: 'Name', value: 'template' } },
                                  { kind: 'Field', name: { kind: 'Name', value: 'mechanics' } },
                                ],
                              },
                            },
                            {
                              kind: 'Field',
                              name: { kind: 'Name', value: 'elements' },
                              selectionSet: {
                                kind: 'SelectionSet',
                                selections: [
                                  { kind: 'Field', name: { kind: 'Name', value: 'id' } },
                                  { kind: 'Field', name: { kind: 'Name', value: 'qname' } },
                                  { kind: 'Field', name: { kind: 'Name', value: 'name' } },
                                  { kind: 'Field', name: { kind: 'Name', value: 'code' } },
                                  { kind: 'Field', name: { kind: 'Name', value: 'elementType' } },
                                  { kind: 'Field', name: { kind: 'Name', value: 'isAbstract' } },
                                  { kind: 'Field', name: { kind: 'Name', value: 'isMonetary' } },
                                  { kind: 'Field', name: { kind: 'Name', value: 'balanceType' } },
                                  { kind: 'Field', name: { kind: 'Name', value: 'periodType' } },
                                ],
                              },
                            },
                            {
                              kind: 'Field',
                              name: { kind: 'Name', value: 'connections' },
                              selectionSet: {
                                kind: 'SelectionSet',
                                selections: [
                                  { kind: 'Field', name: { kind: 'Name', value: 'id' } },
                                  { kind: 'Field', name: { kind: 'Name', value: 'fromElementId' } },
                                  { kind: 'Field', name: { kind: 'Name', value: 'toElementId' } },
                                  {
                                    kind: 'Field',
                                    name: { kind: 'Name', value: 'associationType' },
                                  },
                                  { kind: 'Field', name: { kind: 'Name', value: 'arcrole' } },
                                  { kind: 'Field', name: { kind: 'Name', value: 'orderValue' } },
                                  { kind: 'Field', name: { kind: 'Name', value: 'weight' } },
                                ],
                              },
                            },
                            {
                              kind: 'Field',
                              name: { kind: 'Name', value: 'facts' },
                              selectionSet: {
                                kind: 'SelectionSet',
                                selections: [
                                  { kind: 'Field', name: { kind: 'Name', value: 'id' } },
                                  { kind: 'Field', name: { kind: 'Name', value: 'elementId' } },
                                  { kind: 'Field', name: { kind: 'Name', value: 'value' } },
                                  { kind: 'Field', name: { kind: 'Name', value: 'textValue' } },
                                  { kind: 'Field', name: { kind: 'Name', value: 'factType' } },
                                  { kind: 'Field', name: { kind: 'Name', value: 'contentType' } },
                                  { kind: 'Field', name: { kind: 'Name', value: 'periodStart' } },
                                  { kind: 'Field', name: { kind: 'Name', value: 'periodEnd' } },
                                  { kind: 'Field', name: { kind: 'Name', value: 'periodType' } },
                                  { kind: 'Field', name: { kind: 'Name', value: 'unit' } },
                                  { kind: 'Field', name: { kind: 'Name', value: 'factScope' } },
                                  { kind: 'Field', name: { kind: 'Name', value: 'factSetId' } },
                                  { kind: 'Field', name: { kind: 'Name', value: 'provenance' } },
                                  { kind: 'Field', name: { kind: 'Name', value: 'frozenAt' } },
                                ],
                              },
                            },
                            {
                              kind: 'Field',
                              name: { kind: 'Name', value: 'rules' },
                              selectionSet: {
                                kind: 'SelectionSet',
                                selections: [
                                  { kind: 'Field', name: { kind: 'Name', value: 'id' } },
                                  { kind: 'Field', name: { kind: 'Name', value: 'ruleCategory' } },
                                  { kind: 'Field', name: { kind: 'Name', value: 'rulePattern' } },
                                  { kind: 'Field', name: { kind: 'Name', value: 'ruleCheckKind' } },
                                  {
                                    kind: 'Field',
                                    name: { kind: 'Name', value: 'ruleExpression' },
                                  },
                                  { kind: 'Field', name: { kind: 'Name', value: 'ruleMessage' } },
                                  { kind: 'Field', name: { kind: 'Name', value: 'ruleSeverity' } },
                                  { kind: 'Field', name: { kind: 'Name', value: 'ruleOrigin' } },
                                  {
                                    kind: 'Field',
                                    name: { kind: 'Name', value: 'ruleTarget' },
                                    selectionSet: {
                                      kind: 'SelectionSet',
                                      selections: [
                                        {
                                          kind: 'Field',
                                          name: { kind: 'Name', value: 'targetKind' },
                                        },
                                        {
                                          kind: 'Field',
                                          name: { kind: 'Name', value: 'targetRefId' },
                                        },
                                      ],
                                    },
                                  },
                                  {
                                    kind: 'Field',
                                    name: { kind: 'Name', value: 'ruleVariables' },
                                    selectionSet: {
                                      kind: 'SelectionSet',
                                      selections: [
                                        {
                                          kind: 'Field',
                                          name: { kind: 'Name', value: 'variableName' },
                                        },
                                        {
                                          kind: 'Field',
                                          name: { kind: 'Name', value: 'variableQname' },
                                        },
                                      ],
                                    },
                                  },
                                ],
                              },
                            },
                            {
                              kind: 'Field',
                              name: { kind: 'Name', value: 'factSet' },
                              selectionSet: {
                                kind: 'SelectionSet',
                                selections: [
                                  { kind: 'Field', name: { kind: 'Name', value: 'id' } },
                                  { kind: 'Field', name: { kind: 'Name', value: 'structureId' } },
                                  { kind: 'Field', name: { kind: 'Name', value: 'periodStart' } },
                                  { kind: 'Field', name: { kind: 'Name', value: 'periodEnd' } },
                                  { kind: 'Field', name: { kind: 'Name', value: 'factsetType' } },
                                  { kind: 'Field', name: { kind: 'Name', value: 'entityId' } },
                                  { kind: 'Field', name: { kind: 'Name', value: 'reportId' } },
                                  { kind: 'Field', name: { kind: 'Name', value: 'scenarioId' } },
                                  { kind: 'Field', name: { kind: 'Name', value: 'provenance' } },
                                ],
                              },
                            },
                            {
                              kind: 'Field',
                              name: { kind: 'Name', value: 'verificationResults' },
                              selectionSet: {
                                kind: 'SelectionSet',
                                selections: [
                                  { kind: 'Field', name: { kind: 'Name', value: 'id' } },
                                  { kind: 'Field', name: { kind: 'Name', value: 'ruleId' } },
                                  { kind: 'Field', name: { kind: 'Name', value: 'structureId' } },
                                  { kind: 'Field', name: { kind: 'Name', value: 'factSetId' } },
                                  { kind: 'Field', name: { kind: 'Name', value: 'status' } },
                                  { kind: 'Field', name: { kind: 'Name', value: 'message' } },
                                  { kind: 'Field', name: { kind: 'Name', value: 'periodStart' } },
                                  { kind: 'Field', name: { kind: 'Name', value: 'periodEnd' } },
                                  { kind: 'Field', name: { kind: 'Name', value: 'evaluatedAt' } },
                                ],
                              },
                            },
                            {
                              kind: 'Field',
                              name: { kind: 'Name', value: 'verificationSummary' },
                              selectionSet: {
                                kind: 'SelectionSet',
                                selections: [
                                  { kind: 'Field', name: { kind: 'Name', value: 'total' } },
                                  { kind: 'Field', name: { kind: 'Name', value: 'passed' } },
                                  { kind: 'Field', name: { kind: 'Name', value: 'failed' } },
                                  { kind: 'Field', name: { kind: 'Name', value: 'errored' } },
                                  { kind: 'Field', name: { kind: 'Name', value: 'skipped' } },
                                  {
                                    kind: 'Field',
                                    name: { kind: 'Name', value: 'byCategory' },
                                    selectionSet: {
                                      kind: 'SelectionSet',
                                      selections: [
                                        {
                                          kind: 'Field',
                                          name: { kind: 'Name', value: 'category' },
                                        },
                                        { kind: 'Field', name: { kind: 'Name', value: 'total' } },
                                        { kind: 'Field', name: { kind: 'Name', value: 'passed' } },
                                        { kind: 'Field', name: { kind: 'Name', value: 'failed' } },
                                        { kind: 'Field', name: { kind: 'Name', value: 'errored' } },
                                        { kind: 'Field', name: { kind: 'Name', value: 'skipped' } },
                                      ],
                                    },
                                  },
                                ],
                              },
                            },
                            {
                              kind: 'Field',
                              name: { kind: 'Name', value: 'view' },
                              selectionSet: {
                                kind: 'SelectionSet',
                                selections: [
                                  {
                                    kind: 'Field',
                                    name: { kind: 'Name', value: 'rendering' },
                                    selectionSet: {
                                      kind: 'SelectionSet',
                                      selections: [
                                        {
                                          kind: 'Field',
                                          name: { kind: 'Name', value: 'rows' },
                                          selectionSet: {
                                            kind: 'SelectionSet',
                                            selections: [
                                              {
                                                kind: 'Field',
                                                name: { kind: 'Name', value: 'elementId' },
                                              },
                                              {
                                                kind: 'Field',
                                                name: { kind: 'Name', value: 'elementQname' },
                                              },
                                              {
                                                kind: 'Field',
                                                name: { kind: 'Name', value: 'elementName' },
                                              },
                                              {
                                                kind: 'Field',
                                                name: { kind: 'Name', value: 'classification' },
                                              },
                                              {
                                                kind: 'Field',
                                                name: { kind: 'Name', value: 'balanceType' },
                                              },
                                              {
                                                kind: 'Field',
                                                name: { kind: 'Name', value: 'itemType' },
                                              },
                                              {
                                                kind: 'Field',
                                                name: { kind: 'Name', value: 'values' },
                                              },
                                              {
                                                kind: 'Field',
                                                name: { kind: 'Name', value: 'textValue' },
                                              },
                                              {
                                                kind: 'Field',
                                                name: { kind: 'Name', value: 'isSubtotal' },
                                              },
                                              {
                                                kind: 'Field',
                                                name: { kind: 'Name', value: 'depth' },
                                              },
                                            ],
                                          },
                                        },
                                        {
                                          kind: 'Field',
                                          name: { kind: 'Name', value: 'periods' },
                                          selectionSet: {
                                            kind: 'SelectionSet',
                                            selections: [
                                              {
                                                kind: 'Field',
                                                name: { kind: 'Name', value: 'start' },
                                              },
                                              {
                                                kind: 'Field',
                                                name: { kind: 'Name', value: 'end' },
                                              },
                                              {
                                                kind: 'Field',
                                                name: { kind: 'Name', value: 'label' },
                                              },
                                              {
                                                kind: 'Field',
                                                name: { kind: 'Name', value: 'forecast' },
                                              },
                                            ],
                                          },
                                        },
                                        {
                                          kind: 'Field',
                                          name: { kind: 'Name', value: 'validation' },
                                          selectionSet: {
                                            kind: 'SelectionSet',
                                            selections: [
                                              {
                                                kind: 'Field',
                                                name: { kind: 'Name', value: 'passed' },
                                              },
                                              {
                                                kind: 'Field',
                                                name: { kind: 'Name', value: 'checks' },
                                              },
                                              {
                                                kind: 'Field',
                                                name: { kind: 'Name', value: 'failures' },
                                              },
                                              {
                                                kind: 'Field',
                                                name: { kind: 'Name', value: 'warnings' },
                                              },
                                            ],
                                          },
                                        },
                                        {
                                          kind: 'Field',
                                          name: { kind: 'Name', value: 'unmappedCount' },
                                        },
                                      ],
                                    },
                                  },
                                  {
                                    kind: 'Field',
                                    name: { kind: 'Name', value: 'chart' },
                                    selectionSet: {
                                      kind: 'SelectionSet',
                                      selections: [
                                        {
                                          kind: 'Field',
                                          name: { kind: 'Name', value: 'panels' },
                                          selectionSet: {
                                            kind: 'SelectionSet',
                                            selections: [
                                              {
                                                kind: 'Field',
                                                name: { kind: 'Name', value: 'label' },
                                              },
                                              {
                                                kind: 'Field',
                                                name: { kind: 'Name', value: 'itemType' },
                                              },
                                              {
                                                kind: 'Field',
                                                name: { kind: 'Name', value: 'kind' },
                                              },
                                              {
                                                kind: 'Field',
                                                name: { kind: 'Name', value: 'series' },
                                                selectionSet: {
                                                  kind: 'SelectionSet',
                                                  selections: [
                                                    {
                                                      kind: 'Field',
                                                      name: { kind: 'Name', value: 'key' },
                                                    },
                                                    {
                                                      kind: 'Field',
                                                      name: { kind: 'Name', value: 'elementId' },
                                                    },
                                                    {
                                                      kind: 'Field',
                                                      name: { kind: 'Name', value: 'label' },
                                                    },
                                                  ],
                                                },
                                              },
                                            ],
                                          },
                                        },
                                      ],
                                    },
                                  },
                                ],
                              },
                            },
                          ],
                        },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<GetLedgerReportPackageQuery, GetLedgerReportPackageQueryVariables>
export const ListLedgerReportSharesDocument = {
  kind: 'Document',
  definitions: [
    {
      kind: 'OperationDefinition',
      operation: 'query',
      name: { kind: 'Name', value: 'ListLedgerReportShares' },
      variableDefinitions: [
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'reportId' } },
          type: { kind: 'NamedType', name: { kind: 'Name', value: 'String' } },
        },
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'includeRevoked' } },
          type: {
            kind: 'NonNullType',
            type: { kind: 'NamedType', name: { kind: 'Name', value: 'Boolean' } },
          },
          defaultValue: { kind: 'BooleanValue', value: false },
        },
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'limit' } },
          type: {
            kind: 'NonNullType',
            type: { kind: 'NamedType', name: { kind: 'Name', value: 'Int' } },
          },
          defaultValue: { kind: 'IntValue', value: '100' },
        },
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'offset' } },
          type: {
            kind: 'NonNullType',
            type: { kind: 'NamedType', name: { kind: 'Name', value: 'Int' } },
          },
          defaultValue: { kind: 'IntValue', value: '0' },
        },
      ],
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'reportShares' },
            arguments: [
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'reportId' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'reportId' } },
              },
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'includeRevoked' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'includeRevoked' } },
              },
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'limit' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'limit' } },
              },
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'offset' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'offset' } },
              },
            ],
            selectionSet: {
              kind: 'SelectionSet',
              selections: [
                {
                  kind: 'Field',
                  name: { kind: 'Name', value: 'reportShares' },
                  selectionSet: {
                    kind: 'SelectionSet',
                    selections: [
                      { kind: 'Field', name: { kind: 'Name', value: 'id' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'reportId' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'targetGraphId' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'targetGraphName' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'sharedBy' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'sharedAt' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'revokedAt' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'factCount' } },
                    ],
                  },
                },
                {
                  kind: 'Field',
                  name: { kind: 'Name', value: 'pagination' },
                  selectionSet: {
                    kind: 'SelectionSet',
                    selections: [
                      { kind: 'Field', name: { kind: 'Name', value: 'total' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'limit' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'offset' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'hasMore' } },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<ListLedgerReportSharesQuery, ListLedgerReportSharesQueryVariables>
export const GetLedgerReportingTaxonomyDocument = {
  kind: 'Document',
  definitions: [
    {
      kind: 'OperationDefinition',
      operation: 'query',
      name: { kind: 'Name', value: 'GetLedgerReportingTaxonomy' },
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'reportingTaxonomy' },
            selectionSet: {
              kind: 'SelectionSet',
              selections: [
                { kind: 'Field', name: { kind: 'Name', value: 'id' } },
                { kind: 'Field', name: { kind: 'Name', value: 'name' } },
                { kind: 'Field', name: { kind: 'Name', value: 'description' } },
                { kind: 'Field', name: { kind: 'Name', value: 'taxonomyType' } },
                { kind: 'Field', name: { kind: 'Name', value: 'version' } },
                { kind: 'Field', name: { kind: 'Name', value: 'standard' } },
                { kind: 'Field', name: { kind: 'Name', value: 'namespaceUri' } },
                { kind: 'Field', name: { kind: 'Name', value: 'isShared' } },
                { kind: 'Field', name: { kind: 'Name', value: 'isActive' } },
                { kind: 'Field', name: { kind: 'Name', value: 'isLocked' } },
                { kind: 'Field', name: { kind: 'Name', value: 'sourceTaxonomyId' } },
                { kind: 'Field', name: { kind: 'Name', value: 'targetTaxonomyId' } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  GetLedgerReportingTaxonomyQuery,
  GetLedgerReportingTaxonomyQueryVariables
>
export const ListLedgerReportsDocument = {
  kind: 'Document',
  definitions: [
    {
      kind: 'OperationDefinition',
      operation: 'query',
      name: { kind: 'Name', value: 'ListLedgerReports' },
      variableDefinitions: [
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'lifecycle' } },
          type: {
            kind: 'NonNullType',
            type: { kind: 'NamedType', name: { kind: 'Name', value: 'ReportLifecycle' } },
          },
          defaultValue: { kind: 'EnumValue', value: 'CURRENT' },
        },
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'entityId' } },
          type: { kind: 'NamedType', name: { kind: 'Name', value: 'String' } },
        },
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'structures' } },
          type: {
            kind: 'NonNullType',
            type: { kind: 'NamedType', name: { kind: 'Name', value: 'Boolean' } },
          },
          defaultValue: { kind: 'BooleanValue', value: false },
        },
      ],
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'reports' },
            arguments: [
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'lifecycle' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'lifecycle' } },
              },
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'entityId' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'entityId' } },
              },
            ],
            selectionSet: {
              kind: 'SelectionSet',
              selections: [
                {
                  kind: 'Field',
                  name: { kind: 'Name', value: 'reports' },
                  selectionSet: {
                    kind: 'SelectionSet',
                    selections: [
                      { kind: 'Field', name: { kind: 'Name', value: 'id' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'name' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'entityId' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'taxonomyId' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'generationStatus' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'filingStatus' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'periodType' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'periodStart' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'periodEnd' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'comparative' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'mappingId' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'aiGenerated' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'createdAt' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'lastGenerated' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'entityName' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'sourceGraphId' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'sourceReportId' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'sharedAt' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'origin' } },
                      {
                        kind: 'Field',
                        name: { kind: 'Name', value: 'periods' },
                        selectionSet: {
                          kind: 'SelectionSet',
                          selections: [
                            { kind: 'Field', name: { kind: 'Name', value: 'start' } },
                            { kind: 'Field', name: { kind: 'Name', value: 'end' } },
                            { kind: 'Field', name: { kind: 'Name', value: 'label' } },
                          ],
                        },
                      },
                      {
                        kind: 'Field',
                        name: { kind: 'Name', value: 'structures' },
                        directives: [
                          {
                            kind: 'Directive',
                            name: { kind: 'Name', value: 'include' },
                            arguments: [
                              {
                                kind: 'Argument',
                                name: { kind: 'Name', value: 'if' },
                                value: {
                                  kind: 'Variable',
                                  name: { kind: 'Name', value: 'structures' },
                                },
                              },
                            ],
                          },
                        ],
                        selectionSet: {
                          kind: 'SelectionSet',
                          selections: [
                            { kind: 'Field', name: { kind: 'Name', value: 'id' } },
                            { kind: 'Field', name: { kind: 'Name', value: 'name' } },
                            { kind: 'Field', name: { kind: 'Name', value: 'blockType' } },
                          ],
                        },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<ListLedgerReportsQuery, ListLedgerReportsQueryVariables>
export const GetLedgerStatementDocument = {
  kind: 'Document',
  definitions: [
    {
      kind: 'OperationDefinition',
      operation: 'query',
      name: { kind: 'Name', value: 'GetLedgerStatement' },
      variableDefinitions: [
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'reportId' } },
          type: {
            kind: 'NonNullType',
            type: { kind: 'NamedType', name: { kind: 'Name', value: 'String' } },
          },
        },
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'blockType' } },
          type: {
            kind: 'NonNullType',
            type: { kind: 'NamedType', name: { kind: 'Name', value: 'String' } },
          },
        },
      ],
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'statement' },
            arguments: [
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'reportId' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'reportId' } },
              },
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'blockType' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'blockType' } },
              },
            ],
            selectionSet: {
              kind: 'SelectionSet',
              selections: [
                { kind: 'Field', name: { kind: 'Name', value: 'reportId' } },
                { kind: 'Field', name: { kind: 'Name', value: 'structureId' } },
                { kind: 'Field', name: { kind: 'Name', value: 'structureName' } },
                { kind: 'Field', name: { kind: 'Name', value: 'blockType' } },
                { kind: 'Field', name: { kind: 'Name', value: 'unmappedCount' } },
                {
                  kind: 'Field',
                  name: { kind: 'Name', value: 'periods' },
                  selectionSet: {
                    kind: 'SelectionSet',
                    selections: [
                      { kind: 'Field', name: { kind: 'Name', value: 'start' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'end' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'label' } },
                    ],
                  },
                },
                {
                  kind: 'Field',
                  name: { kind: 'Name', value: 'rows' },
                  selectionSet: {
                    kind: 'SelectionSet',
                    selections: [
                      { kind: 'Field', name: { kind: 'Name', value: 'elementId' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'elementQname' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'elementName' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'trait' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'values' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'isSubtotal' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'depth' } },
                    ],
                  },
                },
                {
                  kind: 'Field',
                  name: { kind: 'Name', value: 'validation' },
                  selectionSet: {
                    kind: 'SelectionSet',
                    selections: [
                      { kind: 'Field', name: { kind: 'Name', value: 'passed' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'checks' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'failures' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'warnings' } },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<GetLedgerStatementQuery, GetLedgerStatementQueryVariables>
export const ListLedgerStructuresDocument = {
  kind: 'Document',
  definitions: [
    {
      kind: 'OperationDefinition',
      operation: 'query',
      name: { kind: 'Name', value: 'ListLedgerStructures' },
      variableDefinitions: [
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'taxonomyId' } },
          type: { kind: 'NamedType', name: { kind: 'Name', value: 'String' } },
        },
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'blockType' } },
          type: { kind: 'NamedType', name: { kind: 'Name', value: 'String' } },
        },
      ],
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'structures' },
            arguments: [
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'taxonomyId' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'taxonomyId' } },
              },
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'blockType' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'blockType' } },
              },
            ],
            selectionSet: {
              kind: 'SelectionSet',
              selections: [
                {
                  kind: 'Field',
                  name: { kind: 'Name', value: 'structures' },
                  selectionSet: {
                    kind: 'SelectionSet',
                    selections: [
                      { kind: 'Field', name: { kind: 'Name', value: 'id' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'name' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'description' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'blockType' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'taxonomyId' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'isActive' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'framework' } },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<ListLedgerStructuresQuery, ListLedgerStructuresQueryVariables>
export const GetLedgerSummaryDocument = {
  kind: 'Document',
  definitions: [
    {
      kind: 'OperationDefinition',
      operation: 'query',
      name: { kind: 'Name', value: 'GetLedgerSummary' },
      variableDefinitions: [
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'entityId' } },
          type: { kind: 'NamedType', name: { kind: 'Name', value: 'String' } },
        },
      ],
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'summary' },
            arguments: [
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'entityId' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'entityId' } },
              },
            ],
            selectionSet: {
              kind: 'SelectionSet',
              selections: [
                { kind: 'Field', name: { kind: 'Name', value: 'graphId' } },
                { kind: 'Field', name: { kind: 'Name', value: 'entityId' } },
                { kind: 'Field', name: { kind: 'Name', value: 'accountCount' } },
                { kind: 'Field', name: { kind: 'Name', value: 'transactionCount' } },
                { kind: 'Field', name: { kind: 'Name', value: 'entryCount' } },
                { kind: 'Field', name: { kind: 'Name', value: 'lineItemCount' } },
                { kind: 'Field', name: { kind: 'Name', value: 'earliestTransactionDate' } },
                { kind: 'Field', name: { kind: 'Name', value: 'latestTransactionDate' } },
                { kind: 'Field', name: { kind: 'Name', value: 'connectionCount' } },
                { kind: 'Field', name: { kind: 'Name', value: 'lastSyncAt' } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<GetLedgerSummaryQuery, GetLedgerSummaryQueryVariables>
export const ListLedgerTaxonomiesDocument = {
  kind: 'Document',
  definitions: [
    {
      kind: 'OperationDefinition',
      operation: 'query',
      name: { kind: 'Name', value: 'ListLedgerTaxonomies' },
      variableDefinitions: [
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'taxonomyType' } },
          type: { kind: 'NamedType', name: { kind: 'Name', value: 'String' } },
        },
      ],
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'taxonomies' },
            arguments: [
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'taxonomyType' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'taxonomyType' } },
              },
            ],
            selectionSet: {
              kind: 'SelectionSet',
              selections: [
                {
                  kind: 'Field',
                  name: { kind: 'Name', value: 'taxonomies' },
                  selectionSet: {
                    kind: 'SelectionSet',
                    selections: [
                      { kind: 'Field', name: { kind: 'Name', value: 'id' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'name' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'description' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'taxonomyType' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'version' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'standard' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'namespaceUri' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'isShared' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'isActive' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'isLocked' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'sourceTaxonomyId' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'targetTaxonomyId' } },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<ListLedgerTaxonomiesQuery, ListLedgerTaxonomiesQueryVariables>
export const GetLedgerTransactionDocument = {
  kind: 'Document',
  definitions: [
    {
      kind: 'OperationDefinition',
      operation: 'query',
      name: { kind: 'Name', value: 'GetLedgerTransaction' },
      variableDefinitions: [
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'transactionId' } },
          type: {
            kind: 'NonNullType',
            type: { kind: 'NamedType', name: { kind: 'Name', value: 'String' } },
          },
        },
      ],
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'transaction' },
            arguments: [
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'transactionId' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'transactionId' } },
              },
            ],
            selectionSet: {
              kind: 'SelectionSet',
              selections: [
                { kind: 'Field', name: { kind: 'Name', value: 'id' } },
                { kind: 'Field', name: { kind: 'Name', value: 'number' } },
                { kind: 'Field', name: { kind: 'Name', value: 'type' } },
                { kind: 'Field', name: { kind: 'Name', value: 'category' } },
                { kind: 'Field', name: { kind: 'Name', value: 'amount' } },
                { kind: 'Field', name: { kind: 'Name', value: 'currency' } },
                { kind: 'Field', name: { kind: 'Name', value: 'date' } },
                { kind: 'Field', name: { kind: 'Name', value: 'dueDate' } },
                { kind: 'Field', name: { kind: 'Name', value: 'merchantName' } },
                { kind: 'Field', name: { kind: 'Name', value: 'referenceNumber' } },
                { kind: 'Field', name: { kind: 'Name', value: 'description' } },
                { kind: 'Field', name: { kind: 'Name', value: 'source' } },
                { kind: 'Field', name: { kind: 'Name', value: 'sourceId' } },
                { kind: 'Field', name: { kind: 'Name', value: 'status' } },
                { kind: 'Field', name: { kind: 'Name', value: 'postedAt' } },
                {
                  kind: 'Field',
                  name: { kind: 'Name', value: 'entries' },
                  selectionSet: {
                    kind: 'SelectionSet',
                    selections: [
                      { kind: 'Field', name: { kind: 'Name', value: 'id' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'number' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'type' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'postingDate' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'memo' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'status' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'postedAt' } },
                      {
                        kind: 'Field',
                        name: { kind: 'Name', value: 'lineItems' },
                        selectionSet: {
                          kind: 'SelectionSet',
                          selections: [
                            { kind: 'Field', name: { kind: 'Name', value: 'id' } },
                            { kind: 'Field', name: { kind: 'Name', value: 'accountId' } },
                            { kind: 'Field', name: { kind: 'Name', value: 'accountName' } },
                            { kind: 'Field', name: { kind: 'Name', value: 'accountCode' } },
                            { kind: 'Field', name: { kind: 'Name', value: 'debitAmount' } },
                            { kind: 'Field', name: { kind: 'Name', value: 'creditAmount' } },
                            { kind: 'Field', name: { kind: 'Name', value: 'description' } },
                            { kind: 'Field', name: { kind: 'Name', value: 'lineOrder' } },
                            { kind: 'Field', name: { kind: 'Name', value: 'flowQname' } },
                            {
                              kind: 'Field',
                              name: { kind: 'Name', value: 'dimensions' },
                              selectionSet: {
                                kind: 'SelectionSet',
                                selections: [
                                  { kind: 'Field', name: { kind: 'Name', value: 'id' } },
                                  { kind: 'Field', name: { kind: 'Name', value: 'dimensionType' } },
                                  { kind: 'Field', name: { kind: 'Name', value: 'name' } },
                                ],
                              },
                            },
                          ],
                        },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<GetLedgerTransactionQuery, GetLedgerTransactionQueryVariables>
export const ListLedgerTransactionsDocument = {
  kind: 'Document',
  definitions: [
    {
      kind: 'OperationDefinition',
      operation: 'query',
      name: { kind: 'Name', value: 'ListLedgerTransactions' },
      variableDefinitions: [
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'type' } },
          type: { kind: 'NamedType', name: { kind: 'Name', value: 'String' } },
        },
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'startDate' } },
          type: { kind: 'NamedType', name: { kind: 'Name', value: 'Date' } },
        },
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'endDate' } },
          type: { kind: 'NamedType', name: { kind: 'Name', value: 'Date' } },
        },
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'limit' } },
          type: {
            kind: 'NonNullType',
            type: { kind: 'NamedType', name: { kind: 'Name', value: 'Int' } },
          },
          defaultValue: { kind: 'IntValue', value: '100' },
        },
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'offset' } },
          type: {
            kind: 'NonNullType',
            type: { kind: 'NamedType', name: { kind: 'Name', value: 'Int' } },
          },
          defaultValue: { kind: 'IntValue', value: '0' },
        },
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'entityId' } },
          type: { kind: 'NamedType', name: { kind: 'Name', value: 'String' } },
        },
      ],
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'transactions' },
            arguments: [
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'type' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'type' } },
              },
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'startDate' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'startDate' } },
              },
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'endDate' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'endDate' } },
              },
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'limit' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'limit' } },
              },
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'offset' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'offset' } },
              },
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'entityId' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'entityId' } },
              },
            ],
            selectionSet: {
              kind: 'SelectionSet',
              selections: [
                {
                  kind: 'Field',
                  name: { kind: 'Name', value: 'transactions' },
                  selectionSet: {
                    kind: 'SelectionSet',
                    selections: [
                      { kind: 'Field', name: { kind: 'Name', value: 'id' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'number' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'type' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'category' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'amount' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'currency' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'date' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'dueDate' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'merchantName' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'referenceNumber' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'description' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'source' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'status' } },
                    ],
                  },
                },
                {
                  kind: 'Field',
                  name: { kind: 'Name', value: 'pagination' },
                  selectionSet: {
                    kind: 'SelectionSet',
                    selections: [
                      { kind: 'Field', name: { kind: 'Name', value: 'total' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'limit' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'offset' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'hasMore' } },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<ListLedgerTransactionsQuery, ListLedgerTransactionsQueryVariables>
export const GetLedgerTrialBalanceDocument = {
  kind: 'Document',
  definitions: [
    {
      kind: 'OperationDefinition',
      operation: 'query',
      name: { kind: 'Name', value: 'GetLedgerTrialBalance' },
      variableDefinitions: [
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'startDate' } },
          type: { kind: 'NamedType', name: { kind: 'Name', value: 'Date' } },
        },
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'endDate' } },
          type: { kind: 'NamedType', name: { kind: 'Name', value: 'Date' } },
        },
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'entityId' } },
          type: { kind: 'NamedType', name: { kind: 'Name', value: 'String' } },
        },
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'dimensionType' } },
          type: { kind: 'NamedType', name: { kind: 'Name', value: 'String' } },
        },
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'dimensionMemberId' } },
          type: { kind: 'NamedType', name: { kind: 'Name', value: 'String' } },
        },
      ],
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'trialBalance' },
            arguments: [
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'startDate' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'startDate' } },
              },
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'endDate' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'endDate' } },
              },
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'entityId' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'entityId' } },
              },
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'dimensionType' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'dimensionType' } },
              },
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'dimensionMemberId' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'dimensionMemberId' } },
              },
            ],
            selectionSet: {
              kind: 'SelectionSet',
              selections: [
                { kind: 'Field', name: { kind: 'Name', value: 'totalDebits' } },
                { kind: 'Field', name: { kind: 'Name', value: 'totalCredits' } },
                { kind: 'Field', name: { kind: 'Name', value: 'sliced' } },
                {
                  kind: 'Field',
                  name: { kind: 'Name', value: 'rows' },
                  selectionSet: {
                    kind: 'SelectionSet',
                    selections: [
                      { kind: 'Field', name: { kind: 'Name', value: 'accountId' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'accountCode' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'accountName' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'trait' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'accountType' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'totalDebits' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'totalCredits' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'netBalance' } },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<GetLedgerTrialBalanceQuery, GetLedgerTrialBalanceQueryVariables>
export const ListLedgerUnmappedElementsDocument = {
  kind: 'Document',
  definitions: [
    {
      kind: 'OperationDefinition',
      operation: 'query',
      name: { kind: 'Name', value: 'ListLedgerUnmappedElements' },
      variableDefinitions: [
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'mappingId' } },
          type: { kind: 'NamedType', name: { kind: 'Name', value: 'String' } },
        },
      ],
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'unmappedElements' },
            arguments: [
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'mappingId' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'mappingId' } },
              },
            ],
            selectionSet: {
              kind: 'SelectionSet',
              selections: [
                { kind: 'Field', name: { kind: 'Name', value: 'id' } },
                { kind: 'Field', name: { kind: 'Name', value: 'code' } },
                { kind: 'Field', name: { kind: 'Name', value: 'name' } },
                { kind: 'Field', name: { kind: 'Name', value: 'trait' } },
                { kind: 'Field', name: { kind: 'Name', value: 'balanceType' } },
                { kind: 'Field', name: { kind: 'Name', value: 'externalSource' } },
                {
                  kind: 'Field',
                  name: { kind: 'Name', value: 'suggestedTargets' },
                  selectionSet: {
                    kind: 'SelectionSet',
                    selections: [
                      { kind: 'Field', name: { kind: 'Name', value: 'elementId' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'qname' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'name' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'confidence' } },
                    ],
                  },
                },
                {
                  kind: 'Field',
                  name: { kind: 'Name', value: 'netsAgainst' },
                  selectionSet: {
                    kind: 'SelectionSet',
                    selections: [
                      { kind: 'Field', name: { kind: 'Name', value: 'elementId' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'qname' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'name' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'confidence' } },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ListLedgerUnmappedElementsQuery,
  ListLedgerUnmappedElementsQueryVariables
>
export const ListLibraryTaxonomyArcsDocument = {
  kind: 'Document',
  definitions: [
    {
      kind: 'OperationDefinition',
      operation: 'query',
      name: { kind: 'Name', value: 'ListLibraryTaxonomyArcs' },
      variableDefinitions: [
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'taxonomyId' } },
          type: {
            kind: 'NonNullType',
            type: { kind: 'NamedType', name: { kind: 'Name', value: 'ID' } },
          },
        },
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'associationType' } },
          type: { kind: 'NamedType', name: { kind: 'Name', value: 'String' } },
        },
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'structureId' } },
          type: { kind: 'NamedType', name: { kind: 'Name', value: 'ID' } },
        },
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'limit' } },
          type: {
            kind: 'NonNullType',
            type: { kind: 'NamedType', name: { kind: 'Name', value: 'Int' } },
          },
          defaultValue: { kind: 'IntValue', value: '200' },
        },
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'offset' } },
          type: {
            kind: 'NonNullType',
            type: { kind: 'NamedType', name: { kind: 'Name', value: 'Int' } },
          },
          defaultValue: { kind: 'IntValue', value: '0' },
        },
      ],
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'libraryTaxonomyArcCount' },
            arguments: [
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'taxonomyId' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'taxonomyId' } },
              },
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'associationType' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'associationType' } },
              },
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'structureId' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'structureId' } },
              },
            ],
          },
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'libraryTaxonomyArcs' },
            arguments: [
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'taxonomyId' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'taxonomyId' } },
              },
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'associationType' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'associationType' } },
              },
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'structureId' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'structureId' } },
              },
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'limit' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'limit' } },
              },
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'offset' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'offset' } },
              },
            ],
            selectionSet: {
              kind: 'SelectionSet',
              selections: [
                { kind: 'Field', name: { kind: 'Name', value: 'id' } },
                { kind: 'Field', name: { kind: 'Name', value: 'structureId' } },
                { kind: 'Field', name: { kind: 'Name', value: 'structureName' } },
                { kind: 'Field', name: { kind: 'Name', value: 'fromElementId' } },
                { kind: 'Field', name: { kind: 'Name', value: 'fromElementQname' } },
                { kind: 'Field', name: { kind: 'Name', value: 'fromElementName' } },
                { kind: 'Field', name: { kind: 'Name', value: 'fromElementTrait' } },
                { kind: 'Field', name: { kind: 'Name', value: 'fromElementIsAbstract' } },
                { kind: 'Field', name: { kind: 'Name', value: 'toElementId' } },
                { kind: 'Field', name: { kind: 'Name', value: 'toElementQname' } },
                { kind: 'Field', name: { kind: 'Name', value: 'toElementName' } },
                { kind: 'Field', name: { kind: 'Name', value: 'toElementTrait' } },
                { kind: 'Field', name: { kind: 'Name', value: 'toElementIsAbstract' } },
                { kind: 'Field', name: { kind: 'Name', value: 'associationType' } },
                { kind: 'Field', name: { kind: 'Name', value: 'arcrole' } },
                { kind: 'Field', name: { kind: 'Name', value: 'orderValue' } },
                { kind: 'Field', name: { kind: 'Name', value: 'weight' } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<ListLibraryTaxonomyArcsQuery, ListLibraryTaxonomyArcsQueryVariables>
export const GetLibraryElementArcsDocument = {
  kind: 'Document',
  definitions: [
    {
      kind: 'OperationDefinition',
      operation: 'query',
      name: { kind: 'Name', value: 'GetLibraryElementArcs' },
      variableDefinitions: [
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'id' } },
          type: {
            kind: 'NonNullType',
            type: { kind: 'NamedType', name: { kind: 'Name', value: 'ID' } },
          },
        },
      ],
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'libraryElementArcs' },
            arguments: [
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'id' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'id' } },
              },
            ],
            selectionSet: {
              kind: 'SelectionSet',
              selections: [
                { kind: 'Field', name: { kind: 'Name', value: 'id' } },
                { kind: 'Field', name: { kind: 'Name', value: 'direction' } },
                { kind: 'Field', name: { kind: 'Name', value: 'associationType' } },
                { kind: 'Field', name: { kind: 'Name', value: 'arcrole' } },
                { kind: 'Field', name: { kind: 'Name', value: 'taxonomyId' } },
                { kind: 'Field', name: { kind: 'Name', value: 'taxonomyStandard' } },
                { kind: 'Field', name: { kind: 'Name', value: 'taxonomyName' } },
                { kind: 'Field', name: { kind: 'Name', value: 'structureId' } },
                { kind: 'Field', name: { kind: 'Name', value: 'structureName' } },
                {
                  kind: 'Field',
                  name: { kind: 'Name', value: 'peer' },
                  selectionSet: {
                    kind: 'SelectionSet',
                    selections: [
                      { kind: 'Field', name: { kind: 'Name', value: 'id' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'qname' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'name' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'trait' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'source' } },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<GetLibraryElementArcsQuery, GetLibraryElementArcsQueryVariables>
export const GetLibraryElementClassificationsDocument = {
  kind: 'Document',
  definitions: [
    {
      kind: 'OperationDefinition',
      operation: 'query',
      name: { kind: 'Name', value: 'GetLibraryElementClassifications' },
      variableDefinitions: [
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'id' } },
          type: {
            kind: 'NonNullType',
            type: { kind: 'NamedType', name: { kind: 'Name', value: 'ID' } },
          },
        },
      ],
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'libraryElementClassifications' },
            arguments: [
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'id' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'id' } },
              },
            ],
            selectionSet: {
              kind: 'SelectionSet',
              selections: [
                { kind: 'Field', name: { kind: 'Name', value: 'category' } },
                { kind: 'Field', name: { kind: 'Name', value: 'identifier' } },
                { kind: 'Field', name: { kind: 'Name', value: 'name' } },
                { kind: 'Field', name: { kind: 'Name', value: 'isPrimary' } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  GetLibraryElementClassificationsQuery,
  GetLibraryElementClassificationsQueryVariables
>
export const GetLibraryElementEquivalentsDocument = {
  kind: 'Document',
  definitions: [
    {
      kind: 'OperationDefinition',
      operation: 'query',
      name: { kind: 'Name', value: 'GetLibraryElementEquivalents' },
      variableDefinitions: [
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'id' } },
          type: {
            kind: 'NonNullType',
            type: { kind: 'NamedType', name: { kind: 'Name', value: 'ID' } },
          },
        },
      ],
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'libraryElementEquivalents' },
            arguments: [
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'id' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'id' } },
              },
            ],
            selectionSet: {
              kind: 'SelectionSet',
              selections: [
                {
                  kind: 'Field',
                  name: { kind: 'Name', value: 'element' },
                  selectionSet: {
                    kind: 'SelectionSet',
                    selections: [
                      { kind: 'Field', name: { kind: 'Name', value: 'id' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'qname' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'name' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'trait' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'source' } },
                    ],
                  },
                },
                {
                  kind: 'Field',
                  name: { kind: 'Name', value: 'equivalents' },
                  selectionSet: {
                    kind: 'SelectionSet',
                    selections: [
                      { kind: 'Field', name: { kind: 'Name', value: 'id' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'qname' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'name' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'trait' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'source' } },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  GetLibraryElementEquivalentsQuery,
  GetLibraryElementEquivalentsQueryVariables
>
export const ListLibraryElementsDocument = {
  kind: 'Document',
  definitions: [
    {
      kind: 'OperationDefinition',
      operation: 'query',
      name: { kind: 'Name', value: 'ListLibraryElements' },
      variableDefinitions: [
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'taxonomyId' } },
          type: { kind: 'NamedType', name: { kind: 'Name', value: 'ID' } },
        },
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'source' } },
          type: { kind: 'NamedType', name: { kind: 'Name', value: 'String' } },
        },
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'classification' } },
          type: { kind: 'NamedType', name: { kind: 'Name', value: 'String' } },
        },
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'activityType' } },
          type: { kind: 'NamedType', name: { kind: 'Name', value: 'String' } },
        },
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'elementType' } },
          type: { kind: 'NamedType', name: { kind: 'Name', value: 'String' } },
        },
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'isAbstract' } },
          type: { kind: 'NamedType', name: { kind: 'Name', value: 'Boolean' } },
        },
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'limit' } },
          type: {
            kind: 'NonNullType',
            type: { kind: 'NamedType', name: { kind: 'Name', value: 'Int' } },
          },
          defaultValue: { kind: 'IntValue', value: '50' },
        },
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'offset' } },
          type: {
            kind: 'NonNullType',
            type: { kind: 'NamedType', name: { kind: 'Name', value: 'Int' } },
          },
          defaultValue: { kind: 'IntValue', value: '0' },
        },
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'includeLabels' } },
          type: {
            kind: 'NonNullType',
            type: { kind: 'NamedType', name: { kind: 'Name', value: 'Boolean' } },
          },
          defaultValue: { kind: 'BooleanValue', value: false },
        },
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'includeReferences' } },
          type: {
            kind: 'NonNullType',
            type: { kind: 'NamedType', name: { kind: 'Name', value: 'Boolean' } },
          },
          defaultValue: { kind: 'BooleanValue', value: false },
        },
      ],
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'libraryElements' },
            arguments: [
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'taxonomyId' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'taxonomyId' } },
              },
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'source' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'source' } },
              },
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'classification' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'classification' } },
              },
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'activityType' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'activityType' } },
              },
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'elementType' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'elementType' } },
              },
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'isAbstract' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'isAbstract' } },
              },
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'limit' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'limit' } },
              },
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'offset' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'offset' } },
              },
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'includeLabels' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'includeLabels' } },
              },
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'includeReferences' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'includeReferences' } },
              },
            ],
            selectionSet: {
              kind: 'SelectionSet',
              selections: [
                { kind: 'Field', name: { kind: 'Name', value: 'id' } },
                { kind: 'Field', name: { kind: 'Name', value: 'qname' } },
                { kind: 'Field', name: { kind: 'Name', value: 'namespace' } },
                { kind: 'Field', name: { kind: 'Name', value: 'name' } },
                { kind: 'Field', name: { kind: 'Name', value: 'trait' } },
                { kind: 'Field', name: { kind: 'Name', value: 'balanceType' } },
                { kind: 'Field', name: { kind: 'Name', value: 'periodType' } },
                { kind: 'Field', name: { kind: 'Name', value: 'isAbstract' } },
                { kind: 'Field', name: { kind: 'Name', value: 'isMonetary' } },
                { kind: 'Field', name: { kind: 'Name', value: 'elementType' } },
                { kind: 'Field', name: { kind: 'Name', value: 'source' } },
                { kind: 'Field', name: { kind: 'Name', value: 'taxonomyId' } },
                { kind: 'Field', name: { kind: 'Name', value: 'parentId' } },
                {
                  kind: 'Field',
                  name: { kind: 'Name', value: 'labels' },
                  directives: [
                    {
                      kind: 'Directive',
                      name: { kind: 'Name', value: 'include' },
                      arguments: [
                        {
                          kind: 'Argument',
                          name: { kind: 'Name', value: 'if' },
                          value: {
                            kind: 'Variable',
                            name: { kind: 'Name', value: 'includeLabels' },
                          },
                        },
                      ],
                    },
                  ],
                  selectionSet: {
                    kind: 'SelectionSet',
                    selections: [
                      { kind: 'Field', name: { kind: 'Name', value: 'role' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'language' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'text' } },
                    ],
                  },
                },
                {
                  kind: 'Field',
                  name: { kind: 'Name', value: 'references' },
                  directives: [
                    {
                      kind: 'Directive',
                      name: { kind: 'Name', value: 'include' },
                      arguments: [
                        {
                          kind: 'Argument',
                          name: { kind: 'Name', value: 'if' },
                          value: {
                            kind: 'Variable',
                            name: { kind: 'Name', value: 'includeReferences' },
                          },
                        },
                      ],
                    },
                  ],
                  selectionSet: {
                    kind: 'SelectionSet',
                    selections: [
                      { kind: 'Field', name: { kind: 'Name', value: 'refType' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'citation' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'uri' } },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<ListLibraryElementsQuery, ListLibraryElementsQueryVariables>
export const SearchLibraryElementsDocument = {
  kind: 'Document',
  definitions: [
    {
      kind: 'OperationDefinition',
      operation: 'query',
      name: { kind: 'Name', value: 'SearchLibraryElements' },
      variableDefinitions: [
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'query' } },
          type: {
            kind: 'NonNullType',
            type: { kind: 'NamedType', name: { kind: 'Name', value: 'String' } },
          },
        },
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'source' } },
          type: { kind: 'NamedType', name: { kind: 'Name', value: 'String' } },
        },
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'limit' } },
          type: {
            kind: 'NonNullType',
            type: { kind: 'NamedType', name: { kind: 'Name', value: 'Int' } },
          },
          defaultValue: { kind: 'IntValue', value: '50' },
        },
      ],
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'searchLibraryElements' },
            arguments: [
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'query' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'query' } },
              },
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'source' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'source' } },
              },
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'limit' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'limit' } },
              },
            ],
            selectionSet: {
              kind: 'SelectionSet',
              selections: [
                { kind: 'Field', name: { kind: 'Name', value: 'id' } },
                { kind: 'Field', name: { kind: 'Name', value: 'qname' } },
                { kind: 'Field', name: { kind: 'Name', value: 'namespace' } },
                { kind: 'Field', name: { kind: 'Name', value: 'name' } },
                { kind: 'Field', name: { kind: 'Name', value: 'trait' } },
                { kind: 'Field', name: { kind: 'Name', value: 'balanceType' } },
                { kind: 'Field', name: { kind: 'Name', value: 'periodType' } },
                { kind: 'Field', name: { kind: 'Name', value: 'isAbstract' } },
                { kind: 'Field', name: { kind: 'Name', value: 'isMonetary' } },
                { kind: 'Field', name: { kind: 'Name', value: 'elementType' } },
                { kind: 'Field', name: { kind: 'Name', value: 'source' } },
                { kind: 'Field', name: { kind: 'Name', value: 'taxonomyId' } },
                { kind: 'Field', name: { kind: 'Name', value: 'parentId' } },
                {
                  kind: 'Field',
                  name: { kind: 'Name', value: 'labels' },
                  selectionSet: {
                    kind: 'SelectionSet',
                    selections: [
                      { kind: 'Field', name: { kind: 'Name', value: 'role' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'language' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'text' } },
                    ],
                  },
                },
                {
                  kind: 'Field',
                  name: { kind: 'Name', value: 'references' },
                  selectionSet: {
                    kind: 'SelectionSet',
                    selections: [
                      { kind: 'Field', name: { kind: 'Name', value: 'refType' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'citation' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'uri' } },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<SearchLibraryElementsQuery, SearchLibraryElementsQueryVariables>
export const GetLibraryElementDocument = {
  kind: 'Document',
  definitions: [
    {
      kind: 'OperationDefinition',
      operation: 'query',
      name: { kind: 'Name', value: 'GetLibraryElement' },
      variableDefinitions: [
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'id' } },
          type: { kind: 'NamedType', name: { kind: 'Name', value: 'ID' } },
        },
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'qname' } },
          type: { kind: 'NamedType', name: { kind: 'Name', value: 'String' } },
        },
      ],
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'libraryElement' },
            arguments: [
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'id' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'id' } },
              },
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'qname' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'qname' } },
              },
            ],
            selectionSet: {
              kind: 'SelectionSet',
              selections: [
                { kind: 'Field', name: { kind: 'Name', value: 'id' } },
                { kind: 'Field', name: { kind: 'Name', value: 'qname' } },
                { kind: 'Field', name: { kind: 'Name', value: 'namespace' } },
                { kind: 'Field', name: { kind: 'Name', value: 'name' } },
                { kind: 'Field', name: { kind: 'Name', value: 'trait' } },
                { kind: 'Field', name: { kind: 'Name', value: 'balanceType' } },
                { kind: 'Field', name: { kind: 'Name', value: 'periodType' } },
                { kind: 'Field', name: { kind: 'Name', value: 'isAbstract' } },
                { kind: 'Field', name: { kind: 'Name', value: 'isMonetary' } },
                { kind: 'Field', name: { kind: 'Name', value: 'elementType' } },
                { kind: 'Field', name: { kind: 'Name', value: 'source' } },
                { kind: 'Field', name: { kind: 'Name', value: 'taxonomyId' } },
                { kind: 'Field', name: { kind: 'Name', value: 'parentId' } },
                {
                  kind: 'Field',
                  name: { kind: 'Name', value: 'labels' },
                  selectionSet: {
                    kind: 'SelectionSet',
                    selections: [
                      { kind: 'Field', name: { kind: 'Name', value: 'role' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'language' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'text' } },
                    ],
                  },
                },
                {
                  kind: 'Field',
                  name: { kind: 'Name', value: 'references' },
                  selectionSet: {
                    kind: 'SelectionSet',
                    selections: [
                      { kind: 'Field', name: { kind: 'Name', value: 'refType' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'citation' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'uri' } },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<GetLibraryElementQuery, GetLibraryElementQueryVariables>
export const ListLibraryStructuresDocument = {
  kind: 'Document',
  definitions: [
    {
      kind: 'OperationDefinition',
      operation: 'query',
      name: { kind: 'Name', value: 'ListLibraryStructures' },
      variableDefinitions: [
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'taxonomyId' } },
          type: { kind: 'NamedType', name: { kind: 'Name', value: 'ID' } },
        },
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'blockType' } },
          type: { kind: 'NamedType', name: { kind: 'Name', value: 'String' } },
        },
      ],
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'libraryStructures' },
            arguments: [
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'taxonomyId' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'taxonomyId' } },
              },
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'blockType' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'blockType' } },
              },
            ],
            selectionSet: {
              kind: 'SelectionSet',
              selections: [
                { kind: 'Field', name: { kind: 'Name', value: 'id' } },
                { kind: 'Field', name: { kind: 'Name', value: 'name' } },
                { kind: 'Field', name: { kind: 'Name', value: 'blockType' } },
                { kind: 'Field', name: { kind: 'Name', value: 'taxonomyId' } },
                { kind: 'Field', name: { kind: 'Name', value: 'roleUri' } },
                { kind: 'Field', name: { kind: 'Name', value: 'isActive' } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<ListLibraryStructuresQuery, ListLibraryStructuresQueryVariables>
export const GetLibraryStructureDocument = {
  kind: 'Document',
  definitions: [
    {
      kind: 'OperationDefinition',
      operation: 'query',
      name: { kind: 'Name', value: 'GetLibraryStructure' },
      variableDefinitions: [
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'id' } },
          type: {
            kind: 'NonNullType',
            type: { kind: 'NamedType', name: { kind: 'Name', value: 'ID' } },
          },
        },
      ],
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'libraryStructure' },
            arguments: [
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'id' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'id' } },
              },
            ],
            selectionSet: {
              kind: 'SelectionSet',
              selections: [
                { kind: 'Field', name: { kind: 'Name', value: 'id' } },
                { kind: 'Field', name: { kind: 'Name', value: 'name' } },
                { kind: 'Field', name: { kind: 'Name', value: 'blockType' } },
                { kind: 'Field', name: { kind: 'Name', value: 'taxonomyId' } },
                { kind: 'Field', name: { kind: 'Name', value: 'roleUri' } },
                { kind: 'Field', name: { kind: 'Name', value: 'isActive' } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<GetLibraryStructureQuery, GetLibraryStructureQueryVariables>
export const ListLibraryTaxonomiesDocument = {
  kind: 'Document',
  definitions: [
    {
      kind: 'OperationDefinition',
      operation: 'query',
      name: { kind: 'Name', value: 'ListLibraryTaxonomies' },
      variableDefinitions: [
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'standard' } },
          type: { kind: 'NamedType', name: { kind: 'Name', value: 'String' } },
        },
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'includeElementCount' } },
          type: {
            kind: 'NonNullType',
            type: { kind: 'NamedType', name: { kind: 'Name', value: 'Boolean' } },
          },
          defaultValue: { kind: 'BooleanValue', value: false },
        },
      ],
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'libraryTaxonomies' },
            arguments: [
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'standard' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'standard' } },
              },
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'includeElementCount' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'includeElementCount' } },
              },
            ],
            selectionSet: {
              kind: 'SelectionSet',
              selections: [
                { kind: 'Field', name: { kind: 'Name', value: 'id' } },
                { kind: 'Field', name: { kind: 'Name', value: 'name' } },
                { kind: 'Field', name: { kind: 'Name', value: 'description' } },
                { kind: 'Field', name: { kind: 'Name', value: 'standard' } },
                { kind: 'Field', name: { kind: 'Name', value: 'version' } },
                { kind: 'Field', name: { kind: 'Name', value: 'namespaceUri' } },
                { kind: 'Field', name: { kind: 'Name', value: 'taxonomyType' } },
                { kind: 'Field', name: { kind: 'Name', value: 'isShared' } },
                { kind: 'Field', name: { kind: 'Name', value: 'isActive' } },
                { kind: 'Field', name: { kind: 'Name', value: 'isLocked' } },
                { kind: 'Field', name: { kind: 'Name', value: 'elementCount' } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<ListLibraryTaxonomiesQuery, ListLibraryTaxonomiesQueryVariables>
export const GetLibraryTaxonomyDocument = {
  kind: 'Document',
  definitions: [
    {
      kind: 'OperationDefinition',
      operation: 'query',
      name: { kind: 'Name', value: 'GetLibraryTaxonomy' },
      variableDefinitions: [
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'id' } },
          type: { kind: 'NamedType', name: { kind: 'Name', value: 'ID' } },
        },
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'standard' } },
          type: { kind: 'NamedType', name: { kind: 'Name', value: 'String' } },
        },
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'version' } },
          type: { kind: 'NamedType', name: { kind: 'Name', value: 'String' } },
        },
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'includeElementCount' } },
          type: {
            kind: 'NonNullType',
            type: { kind: 'NamedType', name: { kind: 'Name', value: 'Boolean' } },
          },
          defaultValue: { kind: 'BooleanValue', value: false },
        },
      ],
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'libraryTaxonomy' },
            arguments: [
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'id' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'id' } },
              },
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'standard' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'standard' } },
              },
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'version' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'version' } },
              },
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'includeElementCount' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'includeElementCount' } },
              },
            ],
            selectionSet: {
              kind: 'SelectionSet',
              selections: [
                { kind: 'Field', name: { kind: 'Name', value: 'id' } },
                { kind: 'Field', name: { kind: 'Name', value: 'name' } },
                { kind: 'Field', name: { kind: 'Name', value: 'description' } },
                { kind: 'Field', name: { kind: 'Name', value: 'standard' } },
                { kind: 'Field', name: { kind: 'Name', value: 'version' } },
                { kind: 'Field', name: { kind: 'Name', value: 'namespaceUri' } },
                { kind: 'Field', name: { kind: 'Name', value: 'taxonomyType' } },
                { kind: 'Field', name: { kind: 'Name', value: 'isShared' } },
                { kind: 'Field', name: { kind: 'Name', value: 'isActive' } },
                { kind: 'Field', name: { kind: 'Name', value: 'isLocked' } },
                { kind: 'Field', name: { kind: 'Name', value: 'elementCount' } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<GetLibraryTaxonomyQuery, GetLibraryTaxonomyQueryVariables>
