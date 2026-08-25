import type { Architecture } from '@/lib/diagram'

/**
 * The smallest diagram of the four, and deliberately so — the project is small.
 * Its whole subject is where a piece of work belongs: aggregation in the
 * database rather than the browser, report generation on the server rather than
 * the tab.
 */
export const architecture: Architecture = {
  summary:
    'The dashboard sends a date range and category filter to the API, which asks Postgres for already-grouped totals rather than rows to add up. Exports reuse the same query and are rendered to PDF or CSV on the server.',
  nodes: [
    {
      id: 'dash',
      label: 'Dashboard',
      sub: 'React · charts',
      col: 0,
      row: 1,
      kind: 'client',
      decision: {
        why: 'Three charts on one screen — spend by category, by month, and a running total — all derived from the same set of transactions. The first version fetched every transaction and computed all three in the component.',
        chose: 'Have the API return the grouped shape each chart needs and let the client do nothing but draw. The component holds no arithmetic, which also means a wrong number is traceable to one SQL query.',
        tradeoff: 'Changing a chart now means changing the query behind it, so a purely visual tweak can turn into a backend change.',
        wouldDo: 'Return all three groupings in one response instead of three requests. They always change together, and I only split them because it made each endpoint tidier to write.',
      },
    },
    {
      id: 'api',
      label: 'Express API',
      sub: 'REST · Node',
      col: 1,
      row: 1,
      kind: 'service',
      decision: {
        why: 'Every chart and every export is the same question with a different date range, so filters are the one input the whole app shares — and the one place where accepting a string straight from a query parameter would have been a real problem.',
        chose: 'Parse and validate the range and category server-side, then pass them as bound parameters. The date arithmetic happens in one place, so "this month" means the same thing to a chart and to a CSV.',
        tradeoff: 'The filter contract is duplicated: the client knows the parameter names and the server validates them independently, so adding a filter is an edit in two files.',
        wouldDo: 'Declare the filter shape once with a schema and derive both the client type and the server validation from it, rather than keeping two definitions in sync by remembering to.',
      },
    },
    {
      id: 'report',
      label: 'Report builder',
      sub: 'PDF · CSV',
      col: 2,
      row: 0,
      kind: 'service',
      decision: {
        why: 'Export was the feature I originally built in the browser, because that was faster to write. Then a year of transactions made the tab hang while it laid out a PDF.',
        chose: 'Generate on the server from the same aggregation the charts use, and stream the response. The browser downloads a file instead of building one.',
        tradeoff: 'A large export ties up a request for as long as it takes, and there is no progress indication beyond the browser’s own download state.',
        wouldDo: 'Move anything long-running to a job with a link when it is ready. Fine at this size; wrong the moment an export takes longer than a request should live.',
      },
    },
    {
      id: 'db',
      label: 'PostgreSQL',
      sub: 'txns · categories',
      col: 2,
      row: 1,
      kind: 'store',
      decision: {
        why: 'Everything this app does is grouping and summing over a date range. That is the query the schema has to be good at, and it is the one thing I could name before writing any code.',
        chose: 'Postgres, with an index on the (user, date) pair the filters always use, and totals computed with GROUP BY rather than in application code. The database is better at this than any loop I would write.',
        tradeoff: 'A fixed schema for something a user might reasonably want to extend, and category tagging is a join rather than a field.',
        wouldDo: 'Keep the choice. What I would add is a materialised monthly rollup — the per-transaction table is the right source of truth and the wrong thing to re-aggregate on every dashboard load.',
      },
    },
  ],
  edges: [
    { from: 'dash', to: 'api', label: 'filters' },
    { from: 'api', to: 'report', label: 'export' },
    { from: 'api', to: 'db', label: 'aggregate' },
  ],
  happyPath: ['dash', 'api', 'db'],
}
