import { gql } from 'graphql-request'

/**
 * A report with its adjustments applied, line by line, beside what was
 * reported. Reading it never changes what was reported.
 */
export const GET_ADJUSTED_REPORT = gql`
  query GetInvestorAdjustedReport($reportId: String!, $periodEnd: Date) {
    adjustedReport(reportId: $reportId, periodEnd: $periodEnd) {
      reportId
      entityId
      periodEnd
      scenarioId
      adjustmentId
      adjustments {
        id
        element
        amount
        reason
        category
        periodStart
        createdBy
        createdAt
        suggestedBy
        supersedes
        supersededBy
        withdrawnAt
        withdrawnBy
        acceptedBy
        acceptedAt
      }
      lines {
        element
        name
        kind
        reported
        adjustment
        adjusted
        factId
        reportedFactId
        adjustmentIds
        weights
      }
      notApplied
      metrics {
        element
        name
        reported
        adjusted
        factId
        reportedFactId
        formula
        sourceFactIds
      }
    }
  }
`
