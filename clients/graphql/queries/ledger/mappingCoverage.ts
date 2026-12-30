import { gql } from 'graphql-request'

/**
 * CoA → GAAP mapping coverage stats. Used by the mapping operator to
 * decide "am I done yet?" and by the close screen to show progress.
 *
 * `unreachable` lists accounts that count as mapped but whose target concept
 * rolls up into no statement, so their balances appear in none.
 */
export const GET_MAPPING_COVERAGE = gql`
  query GetLedgerMappingCoverage($mappingId: String!) {
    mappingCoverage(mappingId: $mappingId) {
      mappingId
      totalCoaElements
      mappedCount
      unmappedCount
      coveragePercent
      highConfidence
      mediumConfidence
      lowConfidence
      unreachableCount
      unreachable {
        coaElementId
        coaQname
        coaCode
        coaName
        targetElementId
        targetQname
        targetName
      }
    }
  }
`
