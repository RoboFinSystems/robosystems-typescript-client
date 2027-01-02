import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import type { SetReportMappingRequest } from '../sdk/types.gen'
import { InvestorClient, RoboSystemsApiError } from './InvestorClient'

function createMockResponse(data: unknown, options: { ok?: boolean; status?: number } = {}) {
  return {
    ok: options.ok ?? true,
    status: options.status ?? 200,
    statusText: options.status === 200 ? 'OK' : 'Error',
    headers: new Headers({ 'content-type': 'application/json' }),
    json: async () => data,
    text: async () => JSON.stringify(data),
    blob: async () => new Blob([JSON.stringify(data)]),
    arrayBuffer: async () => new TextEncoder().encode(JSON.stringify(data)).buffer,
  }
}

function gqlResponse<T>(data: T) {
  return createMockResponse({ data })
}

function envelopeResponse<T>(
  operation: string,
  result: T,
  status: 'completed' | 'pending' | 'failed' = 'completed'
) {
  return createMockResponse({
    operation,
    operationId: `op_${operation.toUpperCase()}_01`,
    status,
    result,
    at: '2026-04-14T12:00:00Z',
  })
}

/** URL of the first request the facade sent. */
function requestUrl(mockFetch: ReturnType<typeof vi.fn>): string {
  const [input] = mockFetch.mock.calls[0]
  return input instanceof Request ? input.url : String(input)
}

/** JSON body of the first request the facade sent (REST or GraphQL). */
async function requestBody(mockFetch: ReturnType<typeof vi.fn>): Promise<any> {
  const [input, init] = mockFetch.mock.calls[0]
  if (input instanceof Request) return input.clone().json()
  return JSON.parse(init.body as string)
}

const sampleBlockResult = {
  id: 'port_new',
  name: 'New Fund',
  description: null,
  strategy: 'growth',
  inception_date: '2026-01-01',
  base_currency: 'USD',
  owner: {
    id: 'ent_owner',
    name: 'Family Office',
    source_graph_id: null,
  },
  positions: [
    {
      id: 'pos_new',
      quantity: 100,
      quantity_type: 'shares',
      cost_basis_dollars: 1000,
      current_value_dollars: null,
      valuation_date: null,
      valuation_source: null,
      acquisition_date: '2026-01-01',
      status: 'active',
      notes: null,
      security: {
        id: 'sec_1',
        name: 'Series A Preferred',
        security_type: 'common_stock',
        security_subtype: null,
        is_active: true,
        issuer: {
          id: 'ent_issuer',
          name: 'ACME',
          source_graph_id: 'kg_acme',
        },
        source_graph_id: 'kg_acme',
      },
    },
  ],
  total_cost_basis_dollars: 1000,
  total_current_value_dollars: null,
  active_position_count: 1,
  created_at: '2026-04-14T00:00:00Z',
  updated_at: '2026-04-14T00:00:00Z',
}

describe('InvestorClient', () => {
  let client: InvestorClient
  let mockFetch: ReturnType<typeof vi.fn>

  beforeEach(() => {
    client = new InvestorClient({
      baseUrl: 'http://localhost:8000',
      token: 'test-token',
    })
    mockFetch = vi.fn()
    global.fetch = mockFetch as unknown as typeof fetch
    globalThis.fetch = mockFetch as unknown as typeof fetch
  })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  // ── Portfolios (list / block read) ──────────────────────────────────

  describe('listPortfolios', () => {
    it('returns the paginated portfolio list', async () => {
      mockFetch.mockResolvedValueOnce(
        gqlResponse({
          portfolios: {
            portfolios: [
              {
                id: 'port_1',
                name: 'Seed Fund I',
                description: null,
                strategy: 'early-stage',
                inceptionDate: '2024-01-01',
                baseCurrency: 'USD',
                createdAt: '2024-01-01T00:00:00Z',
                updatedAt: '2024-01-01T00:00:00Z',
              },
            ],
            pagination: { total: 1, limit: 100, offset: 0, hasMore: false },
          },
        })
      )
      const list = await client.listPortfolios('graph_1')
      expect(list?.portfolios).toHaveLength(1)
      expect(list?.portfolios[0].name).toBe('Seed Fund I')
    })
  })

  describe('getPortfolioBlock', () => {
    it('returns null when not found', async () => {
      mockFetch.mockResolvedValueOnce(gqlResponse({ portfolioBlock: null }))
      expect(await client.getPortfolioBlock('graph_1', 'port_x')).toBeNull()
    })

    it('returns the molecule envelope when found', async () => {
      mockFetch.mockResolvedValueOnce(
        gqlResponse({
          portfolioBlock: {
            id: 'port_1',
            name: 'Seed Fund I',
            description: null,
            strategy: 'early-stage',
            inceptionDate: '2024-01-01',
            baseCurrency: 'USD',
            owner: { id: 'ent_owner', name: 'FO', sourceGraphId: null },
            positions: [],
            totalCostBasisDollars: 0,
            totalCurrentValueDollars: null,
            activePositionCount: 0,
            markedPositionCount: 0,
            currentValueIsPartial: false,
            createdAt: '2024-01-01T00:00:00Z',
            updatedAt: '2024-01-01T00:00:00Z',
          },
        })
      )
      const block = await client.getPortfolioBlock('graph_1', 'port_1')
      expect(block?.id).toBe('port_1')
      expect(block?.owner?.name).toBe('FO')
      expect(block?.positions).toEqual([])
    })
  })

  // ── Portfolio Block writes ──────────────────────────────────────────

  describe('createPortfolioBlock', () => {
    it('converts the snake_case envelope result into a camelCase block', async () => {
      mockFetch.mockResolvedValueOnce(envelopeResponse('create-portfolio-block', sampleBlockResult))
      const block = await client.createPortfolioBlock('graph_1', {
        portfolio: { name: 'New Fund', strategy: 'growth' },
        positions: [{ security_id: 'sec_1', quantity: 100, cost_basis: 100000 }],
      })
      expect(block.id).toBe('port_new')
      expect(block.baseCurrency).toBe('USD')
      expect(block.owner?.name).toBe('Family Office')
      expect(block.positions).toHaveLength(1)
      expect(block.positions[0].quantityType).toBe('shares')
      expect(block.positions[0].security.issuer?.sourceGraphId).toBe('kg_acme')
      expect(block.activePositionCount).toBe(1)
    })

    it('POSTs to the create-portfolio-block operation URL', async () => {
      mockFetch.mockResolvedValueOnce(envelopeResponse('create-portfolio-block', sampleBlockResult))
      await client.createPortfolioBlock('graph_42', {
        portfolio: { name: 'New Fund' },
      })
      const req = mockFetch.mock.calls[0][0] as Request
      expect(req.url).toBe(
        'http://localhost:8000/extensions/roboinvestor/graph_42/operations/create-portfolio-block'
      )
      expect(req.method).toBe('POST')
    })
  })

  describe('updatePortfolioBlock', () => {
    it('merges the portfolioId into the body and converts the result', async () => {
      mockFetch.mockResolvedValueOnce(
        envelopeResponse('update-portfolio-block', {
          ...sampleBlockResult,
          name: 'Renamed Fund',
        })
      )
      const block = await client.updatePortfolioBlock('graph_1', 'port_1', {
        portfolio: { name: 'Renamed Fund' },
        positions: { dispose: [{ id: 'pos_old' }] },
      })
      expect(block.name).toBe('Renamed Fund')
      const req = mockFetch.mock.calls[0][0] as Request
      const body = JSON.parse(await req.text())
      expect(body.portfolio_id).toBe('port_1')
      expect(body.portfolio.name).toBe('Renamed Fund')
      expect(body.positions.dispose[0].id).toBe('pos_old')
    })
  })

  describe('deletePortfolioBlock', () => {
    it('returns deleted: true and does not send confirm flag by default', async () => {
      mockFetch.mockResolvedValueOnce(envelopeResponse('delete-portfolio-block', { deleted: true }))
      const result = await client.deletePortfolioBlock('graph_1', 'port_1')
      expect(result.deleted).toBe(true)
      const req = mockFetch.mock.calls[0][0] as Request
      const body = JSON.parse(await req.text())
      expect(body.portfolio_id).toBe('port_1')
      expect(body.confirm_active_positions).toBe(false)
    })

    it('forwards confirmActivePositions when set', async () => {
      mockFetch.mockResolvedValueOnce(envelopeResponse('delete-portfolio-block', { deleted: true }))
      await client.deletePortfolioBlock('graph_1', 'port_1', { confirmActivePositions: true })
      const req = mockFetch.mock.calls[0][0] as Request
      const body = JSON.parse(await req.text())
      expect(body.confirm_active_positions).toBe(true)
    })
  })

  // ── Securities ──────────────────────────────────────────────────────

  describe('listSecurities', () => {
    it('forwards entityId filter as a GraphQL variable', async () => {
      mockFetch.mockResolvedValueOnce(
        gqlResponse({
          securities: {
            securities: [],
            pagination: { total: 0, limit: 100, offset: 0, hasMore: false },
          },
        })
      )
      await client.listSecurities('graph_1', { entityId: 'ent_1' })
      // graphql-request uses positional fetch(url, init) rather than fetch(Request).
      const init = mockFetch.mock.calls[0][1] as RequestInit
      const body = JSON.parse(init.body as string)
      expect(body.variables.entityId).toBe('ent_1')
    })
  })

  describe('createSecurity', () => {
    it('converts the snake_case envelope result into a camelCase security', async () => {
      mockFetch.mockResolvedValueOnce(
        envelopeResponse('create-security', {
          id: 'sec_new',
          entity_id: 'ent_1',
          entity_name: 'ACME',
          source_graph_id: null,
          name: 'Series A Preferred',
          security_type: 'equity',
          security_subtype: 'preferred',
          terms: {},
          is_active: true,
          authorized_shares: 1000000,
          outstanding_shares: 500000,
          created_at: '2026-04-14T00:00:00Z',
          updated_at: '2026-04-14T00:00:00Z',
        })
      )
      const security = await client.createSecurity('graph_1', {
        name: 'Series A Preferred',
        security_type: 'equity',
        entity_id: 'ent_1',
      })
      expect(security.id).toBe('sec_new')
      expect(security.entityId).toBe('ent_1')
      expect(security.entityName).toBe('ACME')
      expect(security.securityType).toBe('equity')
      expect(security.securitySubtype).toBe('preferred')
      expect(security.isActive).toBe(true)
      expect(security.authorizedShares).toBe(1000000)
      expect(security.outstandingShares).toBe(500000)
    })
  })

  // ── Issuers and received reports ────────────────────────────────────

  describe('createIssuer', () => {
    it('returns the issuer entity the operation created', async () => {
      mockFetch.mockResolvedValueOnce(
        envelopeResponse('create-issuer', { id: 'ent_new', name: 'Acme Co' })
      )
      const issuer = await client.createIssuer('graph_1', { name: 'Acme Co' })
      expect(issuer.id).toBe('ent_new')
      expect(issuer.name).toBe('Acme Co')
    })
  })

  describe('ingestReport', () => {
    it('returns what a dry run would load', async () => {
      mockFetch.mockResolvedValueOnce(
        envelopeResponse('ingest-report', {
          dry_run: true,
          report_id: null,
          entity_id: 'ent_new',
          period_end: '2026-10-31',
          kind: 'monthly-package',
          fact_count: 2,
          section_count: 1,
          calculations_checked: 0,
          balance_checked: false,
          conforms_to_library: true,
          departures: [],
        })
      )
      const result = await client.ingestReport('graph_1', {
        entity_id: 'ent_new',
        dry_run: true,
        report: {
          period_end: '2026-10-31',
          kind: 'monthly-package',
          sections: [{ name: 'Balance Sheet', block_type: 'balance_sheet' }],
          facts: [{ concept: 'rs-gaap:Assets', value: 1, end: '2026-10-31', unit: 'USD' }],
        },
      })
      expect(result.fact_count).toBe(2)
      expect(result.conforms_to_library).toBe(true)
    })
  })

  describe('ingestReport by reference', () => {
    it('names an uploaded file by upload_id', async () => {
      mockFetch.mockResolvedValueOnce(
        envelopeResponse('ingest-report', { dry_run: false, report_id: 'rep_1', fact_count: 40 })
      )
      const result = await client.ingestReport('graph_1', {
        entity_id: 'ent_new',
        upload_id: 'upl_1',
      })
      const body = await requestBody(mockFetch)
      expect(body).toEqual({ entity_id: 'ent_new', upload_id: 'upl_1' })
      expect(result.report_id).toBe('rep_1')
    })
  })

  describe('createReportUpload', () => {
    it('returns the upload id and the command that sends the file', async () => {
      mockFetch.mockResolvedValueOnce(
        envelopeResponse('create-report-upload', {
          upload_id: 'upl_1',
          upload_url: 'https://storage.example.com/upl_1',
          content_type: 'application/gzip',
          expires_in: 3600,
          upload_command: 'curl -X PUT ...',
        })
      )
      const upload = await client.createReportUpload('graph_1', {
        file_name: 'report.holon.jsonld.gz',
      })
      expect(requestUrl(mockFetch)).toBe(
        'http://localhost:8000/extensions/roboinvestor/graph_1/operations/create-report-upload'
      )
      expect(await requestBody(mockFetch)).toEqual({ file_name: 'report.holon.jsonld.gz' })
      expect(upload.upload_id).toBe('upl_1')
    })
  })

  // ── Standardization (writes) ────────────────────────────────────────

  describe('setReportMapping', () => {
    it('POSTs the rules and returns the stored draft', async () => {
      mockFetch.mockResolvedValueOnce(
        envelopeResponse('set-report-mapping', {
          mapping_id: 'map_1',
          entity_id: 'ent_1',
          target_taxonomy_id: 'tax_fw',
          version: 1,
          status: 'draft',
          rule_count: 1,
          arc_count: 2,
        })
      )
      const body = {
        entity_id: 'ent_1',
        target_taxonomy_id: 'tax_fw',
        rules: [{ target: 'fw:Revenue', terms: [{ element: 'acme:Sales', weight: 1 }] }],
      }
      const mapping = await client.setReportMapping('graph_1', body as any)
      expect(requestUrl(mockFetch)).toBe(
        'http://localhost:8000/extensions/roboinvestor/graph_1/operations/set-report-mapping'
      )
      expect(await requestBody(mockFetch)).toEqual(body)
      expect(mapping.status).toBe('draft')
      expect(mapping.version).toBe(1)
    })

    it('POSTs the fixes alone for a reporting style', async () => {
      mockFetch.mockResolvedValueOnce(
        envelopeResponse('set-report-mapping', {
          mapping_id: 'map_2',
          entity_id: 'ent_1',
          target_taxonomy_id: 'tax_style',
          version: 1,
          status: 'draft',
          rule_count: 0,
          arc_count: 0,
        })
      )
      const body: SetReportMappingRequest = {
        entity_id: 'ent_1',
        target_taxonomy_id: 'tax_style',
        fixes: [
          {
            statement: 'balance',
            line: 'Vendor financing',
            move: 'is',
            row: 'style:OtherLiabilities',
          },
        ],
      }
      await client.setReportMapping('graph_1', body)
      expect(await requestBody(mockFetch)).toEqual(body)
    })
  })

  describe('previewReportMapping', () => {
    it('returns the mapping as a reviewer reads it', async () => {
      mockFetch.mockResolvedValueOnce(
        envelopeResponse('preview-report-mapping', {
          mapping_id: 'map_1',
          entity_id: 'ent_1',
          target_taxonomy_id: 'tax_fw',
          version: 1,
          status: 'draft',
          periods: ['2026-09-30'],
          rules: [],
          by_period: [],
        })
      )
      const preview = await client.previewReportMapping('graph_1', {
        mapping_id: 'map_1',
        report_id: 'rep_1',
      })
      expect(requestUrl(mockFetch)).toBe(
        'http://localhost:8000/extensions/roboinvestor/graph_1/operations/preview-report-mapping'
      )
      expect(await requestBody(mockFetch)).toEqual({ mapping_id: 'map_1', report_id: 'rep_1' })
      expect(preview.periods).toEqual(['2026-09-30'])
    })
  })

  describe('reviewReportMapping', () => {
    it('records the review and returns who made it', async () => {
      mockFetch.mockResolvedValueOnce(
        envelopeResponse('review-report-mapping', {
          mapping_id: 'map_1',
          entity_id: 'ent_1',
          version: 1,
          status: 'reviewed',
          reviewed_by: 'user_1',
          reviewed_at: '2026-10-01T00:00:00Z',
          review_note: 'Read against the Q3 package',
        })
      )
      const review = await client.reviewReportMapping('graph_1', {
        mapping_id: 'map_1',
        status: 'reviewed',
        note: 'Read against the Q3 package',
      })
      expect(requestUrl(mockFetch)).toBe(
        'http://localhost:8000/extensions/roboinvestor/graph_1/operations/review-report-mapping'
      )
      expect(review.status).toBe('reviewed')
      expect(review.reviewed_by).toBe('user_1')
    })
  })

  describe('standardizeReport', () => {
    it('forwards dry_run and returns the checks and metrics', async () => {
      mockFetch.mockResolvedValueOnce(
        envelopeResponse('standardize-report', {
          dry_run: true,
          report_id: null,
          source_report_id: 'rep_1',
          entity_id: 'ent_1',
          mapping_id: 'map_1',
          mapping_version: 1,
          period_start: '2026-07-01',
          period_end: '2026-09-30',
          unit: 'USD',
          checks: [{ check: 'identities', ok: true }],
          metrics: [{ element: 'fw:GrossMargin', value: 0.4 }],
        })
      )
      const result = await client.standardizeReport('graph_1', {
        report_id: 'rep_1',
        mapping_id: 'map_1',
        dry_run: true,
      })
      expect(requestUrl(mockFetch)).toBe(
        'http://localhost:8000/extensions/roboinvestor/graph_1/operations/standardize-report'
      )
      expect(await requestBody(mockFetch)).toEqual({
        report_id: 'rep_1',
        mapping_id: 'map_1',
        dry_run: true,
      })
      expect(result.dry_run).toBe(true)
      expect(result.report_id).toBeNull()
      expect(result.checks).toHaveLength(1)
      expect(result.metrics).toHaveLength(1)
    })
  })

  describe('adjustReport', () => {
    const standing = {
      report_id: 'rep_std',
      entity_id: 'ent_1',
      period_end: '2026-09-30',
      adjustment_id: null,
      adjustments: [],
      lines: [],
      metrics: [],
    }

    it('records an adjustment on one line', async () => {
      mockFetch.mockResolvedValueOnce(
        envelopeResponse('adjust-report', { ...standing, adjustment_id: 'adj_1' })
      )
      const body = {
        report_id: 'rep_std',
        element: 'fw:OperatingExpenses',
        amount: -250000,
        reason: 'One-time legal settlement',
        category: 'non_recurring',
      }
      const result = await client.adjustReport('graph_1', body)
      expect(requestUrl(mockFetch)).toBe(
        'http://localhost:8000/extensions/roboinvestor/graph_1/operations/adjust-report'
      )
      expect(await requestBody(mockFetch)).toEqual(body)
      expect(result.adjustment_id).toBe('adj_1')
    })

    it('sends only the report id to read what stands', async () => {
      mockFetch.mockResolvedValueOnce(envelopeResponse('adjust-report', standing))
      const result = await client.adjustReport('graph_1', { report_id: 'rep_std' })
      expect(await requestBody(mockFetch)).toEqual({ report_id: 'rep_std' })
      expect(result.adjustment_id).toBeNull()
    })
  })

  describe('disposeCheck', () => {
    it('records a judgement on a failing total', async () => {
      mockFetch.mockResolvedValueOnce(
        envelopeResponse('dispose-check', {
          report_id: 'rep_1',
          entity_id: 'ent_1',
          disposition_id: 'disp_1',
          failing: 1,
          disposed: 1,
          accepted: 0,
        })
      )
      const body = {
        report_id: 'rep_1',
        total: 'acme:TotalAssets',
        category: 'rounding' as const,
        reason: 'Stated in thousands',
      }
      const result = await client.disposeCheck('graph_1', body)
      expect(requestUrl(mockFetch)).toBe(
        'http://localhost:8000/extensions/roboinvestor/graph_1/operations/dispose-check'
      )
      expect(await requestBody(mockFetch)).toEqual(body)
      expect(result.disposition_id).toBe('disp_1')
      expect(result.disposed).toBe(1)
    })

    it('sends only the report id to read the failing checks', async () => {
      mockFetch.mockResolvedValueOnce(
        envelopeResponse('dispose-check', {
          report_id: 'rep_1',
          entity_id: 'ent_1',
          disposition_id: null,
          failing: 2,
          disposed: 0,
          accepted: 0,
        })
      )
      const result = await client.disposeCheck('graph_1', { report_id: 'rep_1' })
      expect(await requestBody(mockFetch)).toEqual({ report_id: 'rep_1' })
      expect(result.failing).toBe(2)
    })
  })

  // ── Standardization (reads) ─────────────────────────────────────────

  describe('listFrameworks', () => {
    it('returns the frameworks the graph holds', async () => {
      mockFetch.mockResolvedValueOnce(
        gqlResponse({
          frameworks: {
            frameworks: [
              {
                id: 'tax_fw',
                name: 'Fund Framework',
                version: '1',
                statements: [
                  { id: 'str_is', name: 'Income', blockType: 'income_statement', elementCount: 12 },
                ],
                metricBlocks: [],
                lineCount: 10,
                totalCount: 2,
                mappingCount: 3,
              },
            ],
          },
        })
      )
      const result = await client.listFrameworks('graph_1')
      expect(requestUrl(mockFetch)).toBe('http://localhost:8000/extensions/graph_1/graphql')
      expect(result?.frameworks[0].statements[0].blockType).toBe('income_statement')
      expect(result?.frameworks[0].mappingCount).toBe(3)
    })
  })

  describe('listReportMappings', () => {
    const empty = gqlResponse({ reportMappings: { mappings: [] } })

    it('forwards the entity and framework filters as GraphQL variables', async () => {
      mockFetch.mockResolvedValueOnce(empty)
      await client.listReportMappings('graph_1', { entityId: 'ent_1', taxonomyId: 'tax_fw' })
      expect((await requestBody(mockFetch)).variables).toEqual({
        entityId: 'ent_1',
        taxonomyId: 'tax_fw',
      })
    })

    it('sends null filters by default and returns the list', async () => {
      mockFetch.mockResolvedValueOnce(
        gqlResponse({
          reportMappings: {
            mappings: [
              {
                mappingId: 'map_1',
                entityId: 'ent_1',
                entityName: 'ACME',
                targetTaxonomyId: 'tax_fw',
                version: 2,
                status: 'reviewed',
                reviewedBy: 'user_1',
                reviewedAt: '2026-10-01T00:00:00Z',
                ruleCount: 14,
                standardizedReports: [
                  {
                    reportId: 'rep_std',
                    sourceReportId: 'rep_1',
                    periodEnd: '2026-09-30',
                    mappingVersion: 2,
                  },
                ],
              },
            ],
          },
        })
      )
      const result = await client.listReportMappings('graph_1')
      expect((await requestBody(mockFetch)).variables).toEqual({
        entityId: null,
        taxonomyId: null,
      })
      expect(result?.mappings[0].status).toBe('reviewed')
      expect(result?.mappings[0].standardizedReports).toEqual([
        {
          reportId: 'rep_std',
          sourceReportId: 'rep_1',
          periodEnd: '2026-09-30',
          mappingVersion: 2,
        },
      ])
    })
  })

  describe('getReportMapping', () => {
    it('returns null when the mapping is not found', async () => {
      mockFetch.mockResolvedValueOnce(gqlResponse({ reportMapping: null }))
      expect(await client.getReportMapping('graph_1', 'missing')).toBeNull()
      expect((await requestBody(mockFetch)).variables).toEqual({
        mappingId: 'missing',
        reportId: null,
        faceSections: null,
      })
    })

    it('forwards the report and face sections and returns the mapping', async () => {
      mockFetch.mockResolvedValueOnce(
        gqlResponse({
          reportMapping: {
            mappingId: 'map_1',
            entityId: 'ent_1',
            targetTaxonomyId: 'tax_fw',
            version: 1,
            status: 'draft',
            periods: ['2026-09-30'],
            rules: [],
            ties: [],
            byPeriod: [],
            problems: [],
          },
        })
      )
      const mapping = await client.getReportMapping('graph_1', 'map_1', {
        reportId: 'rep_1',
        faceSections: ['Balance Sheet'],
      })
      expect((await requestBody(mockFetch)).variables).toEqual({
        mappingId: 'map_1',
        reportId: 'rep_1',
        faceSections: ['Balance Sheet'],
      })
      expect(mapping?.status).toBe('draft')
    })
  })

  describe('getStandardization', () => {
    it('returns null for a report that was not standardized', async () => {
      mockFetch.mockResolvedValueOnce(gqlResponse({ standardization: null }))
      expect(await client.getStandardization('graph_1', 'rep_1')).toBeNull()
    })

    it('returns how the standardized report was made', async () => {
      mockFetch.mockResolvedValueOnce(
        gqlResponse({
          standardization: {
            reportId: 'rep_std',
            entityId: 'ent_1',
            periodEnd: '2026-09-30',
            sourceReportId: 'rep_1',
            sourceMissing: false,
            mappingId: 'map_1',
            mappingVersion: 1,
            mappingStatus: 'reviewed',
            targetTaxonomyId: 'tax_fw',
            targetVersion: '1',
            checks: [
              { check: 'identities', ok: true, detail: null, exact: true, difference: null },
            ],
            left: [],
            problems: [],
            warnings: [],
            earlierPeriods: [],
          },
        })
      )
      const record = await client.getStandardization('graph_1', 'rep_std')
      expect((await requestBody(mockFetch)).variables).toEqual({ reportId: 'rep_std' })
      expect(record?.sourceReportId).toBe('rep_1')
      expect(record?.sourceMissing).toBe(false)
      expect(record?.checks[0].ok).toBe(true)
    })

    it('says when the received report it was made from is gone', async () => {
      mockFetch.mockResolvedValueOnce(
        gqlResponse({
          standardization: {
            reportId: 'rep_std',
            entityId: 'ent_1',
            periodEnd: '2026-09-30',
            sourceReportId: 'rep_1',
            sourceMissing: true,
            mappingId: 'map_1',
            mappingVersion: 1,
            mappingStatus: 'reviewed',
            targetTaxonomyId: 'tax_fw',
            targetVersion: '1',
            checks: [],
            left: [],
            problems: [],
            warnings: [],
            earlierPeriods: [],
          },
        })
      )
      const record = await client.getStandardization('graph_1', 'rep_std')
      expect(record?.sourceMissing).toBe(true)
    })
  })

  describe('getAdjustedReport', () => {
    const adjusted = gqlResponse({
      adjustedReport: {
        reportId: 'rep_std',
        entityId: 'ent_1',
        periodEnd: '2026-09-30',
        scenarioId: 'scn_1',
        adjustmentId: null,
        adjustments: [],
        lines: [
          {
            element: 'fw:OperatingExpenses',
            name: 'Operating expenses',
            kind: 'line',
            reported: 1000000,
            adjustment: -250000,
            adjusted: 750000,
          },
        ],
        notApplied: [],
        metrics: [],
      },
    })

    it('returns each line reported and adjusted', async () => {
      mockFetch.mockResolvedValueOnce(adjusted)
      const report = await client.getAdjustedReport('graph_1', 'rep_std')
      expect((await requestBody(mockFetch)).variables).toEqual({
        reportId: 'rep_std',
        periodEnd: null,
      })
      expect(report?.lines[0].reported).toBe(1000000)
      expect(report?.lines[0].adjusted).toBe(750000)
    })

    it('forwards periodEnd as a GraphQL variable', async () => {
      mockFetch.mockResolvedValueOnce(adjusted)
      await client.getAdjustedReport('graph_1', 'rep_std', { periodEnd: '2026-06-30' })
      expect((await requestBody(mockFetch)).variables).toEqual({
        reportId: 'rep_std',
        periodEnd: '2026-06-30',
      })
    })
  })

  describe('getCheckDispositions', () => {
    it('returns the failing checks and what stands on each', async () => {
      mockFetch.mockResolvedValueOnce(
        gqlResponse({
          checkDispositions: {
            reportId: 'rep_1',
            entityId: 'ent_1',
            dispositionId: null,
            failing: 1,
            disposed: 1,
            accepted: 0,
            checks: [
              {
                total: 'acme:TotalAssets',
                calcGroup: 'Balance Sheet',
                section: 'Balance Sheet',
                holds: true,
                disposition: { id: 'disp_1', category: 'rounding', reason: 'Stated in thousands' },
              },
            ],
            dispositions: [],
          },
        })
      )
      const result = await client.getCheckDispositions('graph_1', 'rep_1')
      expect((await requestBody(mockFetch)).variables).toEqual({ reportId: 'rep_1' })
      expect(result?.failing).toBe(1)
      expect(result?.checks[0].disposition?.category).toBe('rounding')
    })
  })

  // ── Positions (read-only) ───────────────────────────────────────────

  describe('listPositions', () => {
    it('returns positions with pagination', async () => {
      mockFetch.mockResolvedValueOnce(
        gqlResponse({
          positions: {
            positions: [
              {
                id: 'pos_1',
                portfolioId: 'port_1',
                securityId: 'sec_1',
                securityName: 'Series A Preferred',
                entityName: 'ACME',
                quantity: 100,
                quantityType: 'shares',
                costBasis: 100000,
                costBasisDollars: 1000,
                currency: 'USD',
                currentValue: null,
                currentValueDollars: null,
                valuationDate: null,
                valuationSource: null,
                acquisitionDate: '2026-01-01',
                dispositionDate: null,
                status: 'active',
                notes: null,
                createdAt: '2026-01-01T00:00:00Z',
                updatedAt: '2026-01-01T00:00:00Z',
              },
            ],
            pagination: { total: 1, limit: 100, offset: 0, hasMore: false },
          },
        })
      )
      const list = await client.listPositions('graph_1')
      expect(list?.positions).toHaveLength(1)
    })
  })

  // ── Holdings ────────────────────────────────────────────────────────

  describe('getHoldings', () => {
    it('returns the aggregated holdings', async () => {
      mockFetch.mockResolvedValueOnce(
        gqlResponse({
          holdings: {
            totalEntities: 1,
            totalPositions: 2,
            holdings: [
              {
                entityId: 'ent_1',
                entityName: 'ACME',
                sourceGraphId: null,
                totalCostBasisDollars: 2000,
                totalCurrentValueDollars: 2500,
                positionCount: 2,
                markedPositionCount: 1,
                currentValueIsPartial: true,
                securities: [
                  {
                    securityId: 'sec_1',
                    securityName: 'Series A Preferred',
                    securityType: 'equity',
                    quantity: 100,
                    quantityType: 'shares',
                    costBasisDollars: 1000,
                    currentValueDollars: 1250,
                  },
                ],
              },
            ],
          },
        })
      )
      const holdings = await client.getHoldings('graph_1', 'port_1')
      expect(holdings?.totalEntities).toBe(1)
      expect(holdings?.holdings[0].securities).toHaveLength(1)
    })
  })

  describe('constructor', () => {
    it('creates with minimal config', () => {
      const c = new InvestorClient({ baseUrl: 'http://localhost:8000' })
      expect(c).toBeInstanceOf(InvestorClient)
    })
  })
})

describe('InvestorClient writes', () => {
  let mockFetch: ReturnType<typeof vi.fn>

  beforeEach(() => {
    mockFetch = vi.fn()
    global.fetch = mockFetch as unknown as typeof fetch
    globalThis.fetch = mockFetch as unknown as typeof fetch
  })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  it("go to the facade's baseUrl with its credential", async () => {
    const c = new InvestorClient({
      baseUrl: 'https://api.example.com',
      tokenProvider: async () => 'jwt-now',
    })
    mockFetch.mockResolvedValueOnce(envelopeResponse('create-portfolio-block', sampleBlockResult))
    await c.createPortfolioBlock('graph_1', { portfolio: { name: 'New Fund' } } as any)
    const req = mockFetch.mock.calls[0][0] as Request
    expect(req.url).toBe(
      'https://api.example.com/extensions/roboinvestor/graph_1/operations/create-portfolio-block'
    )
    expect(req.headers.get('Authorization')).toBe('Bearer jwt-now')
  })

  describe('an envelope with no result', () => {
    const c = new InvestorClient({ baseUrl: 'http://localhost:8000', token: 'rfs_key' })

    it.each([
      [
        'Create portfolio block',
        'create-portfolio-block',
        () => c.createPortfolioBlock('graph_1', { portfolio: { name: 'X' } } as any),
      ],
      [
        'Update portfolio block',
        'update-portfolio-block',
        () => c.updatePortfolioBlock('graph_1', 'port_1', { portfolio: { name: 'X' } }),
      ],
      [
        'Create security',
        'create-security',
        () => c.createSecurity('graph_1', { name: 'X', security_type: 'common_stock' } as any),
      ],
      [
        'Update security',
        'update-security',
        () => c.updateSecurity('graph_1', 'sec_1', { name: 'X' }),
      ],
      [
        'Create report upload',
        'create-report-upload',
        () => c.createReportUpload('graph_1', { file_name: 'r.holon.jsonld' }),
      ],
      [
        'Set report mapping',
        'set-report-mapping',
        () => c.setReportMapping('graph_1', { entity_id: 'e', target_taxonomy_id: 't', rules: [] }),
      ],
      [
        'Preview report mapping',
        'preview-report-mapping',
        () => c.previewReportMapping('graph_1', { mapping_id: 'map_1' }),
      ],
      [
        'Review report mapping',
        'review-report-mapping',
        () => c.reviewReportMapping('graph_1', { mapping_id: 'map_1' }),
      ],
      [
        'Standardize report',
        'standardize-report',
        () => c.standardizeReport('graph_1', { report_id: 'rep_1', mapping_id: 'map_1' }),
      ],
      ['Adjust report', 'adjust-report', () => c.adjustReport('graph_1', { report_id: 'rep_1' })],
      ['Dispose check', 'dispose-check', () => c.disposeCheck('graph_1', { report_id: 'rep_1' })],
    ])('%s throws a readable error instead of a TypeError', async (label, op, call) => {
      mockFetch.mockResolvedValueOnce(envelopeResponse(op, null))
      await expect(call()).rejects.toThrow(`${label}: operation envelope had no result`)
    })
  })
})

describe('InvestorClient write failures', () => {
  let mockFetch: ReturnType<typeof vi.fn>
  const c = new InvestorClient({ baseUrl: 'http://localhost:8000', token: 'rfs_key' })

  beforeEach(() => {
    mockFetch = vi.fn()
    globalThis.fetch = mockFetch as unknown as typeof fetch
  })

  it('throws RoboSystemsApiError with the status and server detail on a refusal', async () => {
    mockFetch.mockResolvedValueOnce(
      createMockResponse({ detail: 'Security not found' }, { ok: false, status: 404 })
    )
    const err = await c.updateSecurity('graph_1', 'sec_x', { name: 'X' }).catch((e) => e)
    expect(err).toBeInstanceOf(RoboSystemsApiError)
    expect(err.status).toBe(404)
    expect(err.detail).toBe('Security not found')
    expect(err.message).toBe('Update security failed: 404 Security not found')
  })

  it('reports a network failure by its message, with no status', async () => {
    const network = new TypeError('fetch failed')
    mockFetch.mockRejectedValueOnce(network)
    const err = await c.updateSecurity('graph_1', 'sec_1', { name: 'X' }).catch((e) => e)
    expect(err).toBeInstanceOf(RoboSystemsApiError)
    expect(err.message).toBe('Update security failed: fetch failed')
    expect(err.status).toBeUndefined()
    expect(err.cause).toBe(network)
  })
})
