import { gql } from 'graphql-request'

/**
 * A standardized report: the mapping and framework version it was made
 * with, its checks, coverage and what was left. Null for a report that
 * was not made by standardization.
 */
export const GET_STANDARDIZATION = gql`
  query GetInvestorStandardization($reportId: String!) {
    standardization(reportId: $reportId) {
      reportId
      entityId
      periodEnd
      sourceReportId
      sourceMissing
      mappingId
      mappingVersion
      mappingStatus
      targetTaxonomyId
      targetVersion
      checks {
        check
        ok
        detail
        exact
        difference
      }
      coverage
      left {
        element
        name
        value
        isTotal
      }
      problems
      warnings
      earlierPeriods {
        periodStart
        periodEnd
        checks {
          check
          ok
          detail
          exact
          difference
        }
        problems
        warnings
      }
    }
  }
`
