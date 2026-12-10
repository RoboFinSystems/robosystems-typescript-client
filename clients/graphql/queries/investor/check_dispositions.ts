import { gql } from 'graphql-request'

/**
 * A received report's totals that do not foot, each with the disposition
 * standing on it.
 */
export const GET_CHECK_DISPOSITIONS = gql`
  query GetInvestorCheckDispositions($reportId: String!) {
    checkDispositions(reportId: $reportId) {
      reportId
      entityId
      dispositionId
      failing
      disposed
      accepted
      checks {
        total
        calcGroup
        section
        message
        tolerance
        differences
        holds
        disposition {
          id
          total
          calcGroup
          section
          differences
          category
          reason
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
      }
      dispositions {
        id
        total
        calcGroup
        section
        differences
        category
        reason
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
    }
  }
`
