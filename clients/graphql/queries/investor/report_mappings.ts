import { gql } from 'graphql-request'

/**
 * Report mappings, one per company and framework, optionally filtered
 * by entity or framework. A mapping is a draft until reviewed. Each
 * carries the standardized reports it made.
 */
export const LIST_REPORT_MAPPINGS = gql`
  query ListInvestorReportMappings($entityId: String, $taxonomyId: String) {
    reportMappings(entityId: $entityId, taxonomyId: $taxonomyId) {
      mappings {
        mappingId
        entityId
        entityName
        targetTaxonomyId
        version
        status
        reviewedBy
        reviewedAt
        ruleCount
        standardizedReports {
          reportId
          sourceReportId
          periodEnd
          mappingVersion
        }
      }
    }
  }
`
