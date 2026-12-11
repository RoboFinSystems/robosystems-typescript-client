import { gql } from 'graphql-request'

/**
 * Trial balance rolled up to reporting concepts via a mapping structure.
 *
 * Unlike `trialBalance`, which groups by raw CoA account, this query
 * groups by the reporting concept (rs-gaap) each account maps to. Used
 * by the report builder to preview what a generated statement will
 * look like before materializing it.
 *
 * A row with `partOf` set is a breakdown of the concept it names: its
 * accounts are already in that concept's row. The response's own
 * `totalDebits` / `totalCredits` count each account once, so read the
 * grand totals from there and never by summing the rows.
 */
export const GET_MAPPED_TRIAL_BALANCE = gql`
  query GetLedgerMappedTrialBalance($mappingId: String!, $startDate: Date, $endDate: Date) {
    mappedTrialBalance(mappingId: $mappingId, startDate: $startDate, endDate: $endDate) {
      mappingId
      totalDebits
      totalCredits
      rows {
        reportingElementId
        qname
        reportingName
        trait
        balanceType
        totalDebits
        totalCredits
        netBalance
        partOf
      }
    }
  }
`
