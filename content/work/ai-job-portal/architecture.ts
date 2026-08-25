import type { Architecture } from '@/lib/diagram'

/**
 * The featured diagram — it appears on the home page as well as this case study,
 * so it carries the most weight of the four. Five nodes, three columns.
 *
 * The `match` node is the reason this one is featured. "AI-powered" is the kind
 * of phrase that invites a follow-up question in an interview, so the decision
 * panel answers that question before it gets asked.
 */
export const architecture: Architecture = {
  summary:
    'Two client surfaces against one Express API. A seeker search goes to the API, through the match service to be scored, and reads candidate skill data out of MongoDB. Recruiters hit the same API with role checks rather than a service of their own.',
  nodes: [
    {
      id: 'recruiter',
      label: 'Recruiter dash',
      sub: 'React · Tailwind',
      col: 0,
      row: 0,
      kind: 'client',
      decision: {
        why: 'Recruiters open the same three screens every day and care about one thing: which applications are new. Loading every application for every posting made the dashboard slower the more successful a posting was.',
        chose: 'Server-side pagination with the status filter applied in the query, and counts fetched separately so the badge does not force the full list to load.',
        tradeoff: 'Two round trips instead of one, and the counts can be a moment stale relative to the rows underneath them.',
        wouldDo: 'Keep the split, but move the counts into the same aggregation as the rows using a facet stage — one trip, no drift, and I only learned that stage existed afterwards.',
      },
    },
    {
      id: 'seeker',
      label: 'Job seeker UI',
      sub: 'React · search',
      col: 0,
      row: 1,
      kind: 'client',
    },
    {
      id: 'api',
      label: 'Express API',
      sub: 'REST · Node',
      col: 1,
      row: 1,
      kind: 'service',
      decision: {
        why: 'Both audiences need most of the same data — postings, applications, profiles — but must never see the same slice of it. A recruiter reading another recruiter’s pipeline is the failure mode that matters.',
        chose: 'One REST API with the role check in middleware, so every route inherits it, rather than two apps that would drift apart.',
        tradeoff: 'Authorisation is spread across route definitions rather than sitting in one readable place, so reviewing "who can see this" means reading the router.',
        wouldDo: 'Push the ownership filter down into the data layer so a query cannot be written without it. Middleware protects a route; it does not protect a query someone adds later.',
      },
    },
    {
      id: 'match',
      label: 'Match service',
      sub: 'scoring pass',
      col: 2,
      row: 0,
      kind: 'service',
      decision: {
        why: 'The portal needed to rank jobs for a seeker rather than list them by date. I had no labelled data, no training set and no way to evaluate a model, so anything learned would have been a guess I could not measure.',
        chose: 'A deterministic scoring pass over structured fields — skill overlap, weighted by whether a requirement is listed as required or preferred, then experience and location. Explicit and inspectable: I can print why any pair scored what it did.',
        tradeoff: 'It does not generalise. "React" and "React.js" are two different skills to it unless the list is normalised on write, and it understands no synonym it was not told about.',
        wouldDo: 'Keep the scoring pass as the baseline — you need one to know whether anything cleverer is an improvement — and add embeddings for the free-text part of a posting, which is the half this genuinely cannot read.',
      },
    },
    {
      id: 'mongo',
      label: 'MongoDB',
      sub: 'jobs · applicants',
      col: 2,
      row: 2,
      kind: 'store',
      decision: {
        why: 'Postings are heterogeneous — every recruiter wants a different field — and the first version of the search did a full collection scan on every keystroke, which was fine with fifty documents and visibly not fine with a few thousand.',
        chose: 'MongoDB for the flexible posting shape, with compound indexes on the fields the dashboard actually filters by and a text index for keyword search. The index list was derived from the queries, not guessed up front.',
        tradeoff: 'No foreign keys. An application referencing a deleted posting is prevented by application code, which means it is prevented only where I remembered to write that code.',
        wouldDo: 'Split the model: applications and users into Postgres where the relationships are the point, postings left in Mongo where the flexibility is. I reached for one database for the whole app because it was the one I was learning.',
      },
    },
  ],
  edges: [
    { from: 'seeker', to: 'api', label: 'search' },
    { from: 'recruiter', to: 'api', label: 'postings' },
    { from: 'api', to: 'match', label: 'score' },
    { from: 'api', to: 'mongo', label: 'queries' },
    { from: 'match', to: 'mongo', label: 'read skills' },
  ],
  happyPath: ['seeker', 'api', 'match', 'mongo'],
}
