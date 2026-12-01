// A consumer of the packed tarball on a stock Node config (strict, no DOM
// lib). `scripts/check-package.sh` installs the tarball beside this file and
// runs `tsc`: every subpath must resolve to declarations and typecheck.
import { client } from '@robosystems/client'
import { RoboSystemsClients } from '@robosystems/client/clients'
import { InvestorClient } from '@robosystems/client/investor'
import { LedgerClient } from '@robosystems/client/ledger'
import { LibraryClient } from '@robosystems/client/library'
import { OperationClient } from '@robosystems/client/operations'
import { QueryClient, type QueryResult } from '@robosystems/client/query'
import { executeCypher } from '@robosystems/client/sdk'
import type { ExecuteCypherData } from '@robosystems/client/types'

const config = { baseUrl: 'https://api.robosystems.ai', token: 'rfs_key' }

export const facades = [
  new RoboSystemsClients(config),
  new LedgerClient(config),
  new InvestorClient(config),
  new LibraryClient(config),
  new OperationClient(config),
]

export async function rowCount(graphId: string): Promise<number> {
  const result: QueryResult = await new QueryClient(config).query(graphId, 'RETURN 1')
  return result.row_count
}

export const raw = (body: ExecuteCypherData['body']) =>
  executeCypher({ client, path: { graph_id: 'kg_1' }, body })
