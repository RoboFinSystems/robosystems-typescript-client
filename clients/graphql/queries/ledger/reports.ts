import { gql } from 'graphql-request'

/**
 * Report definitions for this graph, most recent first.
 *
 * `lifecycle` defaults to `CURRENT` (archived reports left out); `ARCHIVED`
 * returns only those, `ALL` every report.
 *
 * Includes both native reports (generated from this graph's books) and
 * shared reports (materialized from another graph via a publish list).
 * `sourceGraphId` / `sourceReportId` / `sharedAt` identify shared reports;
 * `origin` says how any report arrived (`authored`, `shared`, `uploaded`).
 *
 * Each report's `structures` (its sections) are selected only when
 * `$structures` is true. A received report brings about a hundred, and the
 * server reads them only when the field is selected, so a list that does not
 * show them leaves them out.
 */
export const LIST_REPORTS = gql`
  query ListLedgerReports(
    $lifecycle: ReportLifecycle! = CURRENT
    $entityId: String
    $structures: Boolean! = false
  ) {
    reports(lifecycle: $lifecycle, entityId: $entityId) {
      reports {
        id
        name
        entityId
        taxonomyId
        generationStatus
        filingStatus
        periodType
        periodStart
        periodEnd
        comparative
        mappingId
        aiGenerated
        createdAt
        lastGenerated
        entityName
        sourceGraphId
        sourceReportId
        sharedAt
        origin
        periods {
          start
          end
          label
        }
        structures @include(if: $structures) {
          id
          name
          blockType
        }
      }
    }
  }
`
