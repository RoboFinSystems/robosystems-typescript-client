import { gql } from 'graphql-request'

/**
 * The frameworks this graph holds: each a taxonomy block of type
 * custom_ontology, with its statements, metric blocks and counts.
 */
export const LIST_FRAMEWORKS = gql`
  query ListInvestorFrameworks {
    frameworks {
      frameworks {
        id
        name
        version
        statements {
          id
          name
          blockType
          elementCount
        }
        metricBlocks {
          id
          name
          blockType
          elementCount
        }
        lineCount
        totalCount
        mappingCount
      }
    }
  }
`
