import { gql } from 'graphql-request'

/**
 * One report mapping read whole: its rules and ties, and per period the
 * checks and what is left unmapped. Nothing is stored.
 */
export const GET_REPORT_MAPPING = gql`
  query GetInvestorReportMapping($mappingId: String!, $reportId: String, $faceSections: [String!]) {
    reportMapping(mappingId: $mappingId, reportId: $reportId, faceSections: $faceSections) {
      mappingId
      entityId
      targetTaxonomyId
      version
      status
      suggestedBy
      reviewedBy
      reviewedAt
      reviewNote
      periods
      rules {
        target
        name
        kind
        values
        terms {
          element
          name
          weight
          values
        }
        absent
        note
        remainder {
          reported
          of
        }
        computedFrom {
          element
          weight
        }
      }
      ties {
        target
        reported {
          element
          weight
        }
      }
      byPeriod {
        periodEnd
        checks {
          check
          ok
          detail
          exact
          difference
        }
        left {
          element
          name
          value
          isTotal
        }
      }
      problems
    }
  }
`
