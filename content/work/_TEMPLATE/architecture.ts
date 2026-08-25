import type { Architecture } from '@/lib/diagram'

/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  ARCHITECTURE TEMPLATE — copy this folder, then edit.
 *
 *  Layout is a grid you declare, not a layout engine: `col` runs left to right,
 *  `row` runs top to bottom, and edge routing follows from the two. Nothing is
 *  computed for you, which means nothing moves on you either.
 *
 *  Budgets, enforced by assertArchitecture() in lib/diagram.ts at build time:
 *    · label       ≤ 19 chars   (13px Inter in a 128px box)
 *    · sub         ≤ 20 chars   (10px mono, same box)
 *    · edge label  ≤ 11 chars   (centred in a 68px column gap)
 *    · one node per (col, row), and every edge must name real node ids
 *
 *  Aim for 5–6 nodes. Past that the diagram stops being scannable, which is the
 *  only thing it is for.
 * ─────────────────────────────────────────────────────────────────────────────
 */
export const architecture: Architecture = {
  /**
   * Plain-language walkthrough of one request, start to finish. Doubles as the
   * figure caption and as the accessible description — so it has to stand alone
   * for someone who never sees the boxes.
   */
  summary:
    'A request enters here, does this, and ends up there. Describe the happy path in one sentence, naming the same components the diagram does.',

  nodes: [
    {
      id: 'client',
      label: 'Client',
      sub: 'Next 16 · RSC',
      col: 0,
      row: 1,
      kind: 'client',

      /**
       * OPTIONAL — and the reason anyone clicks. Nodes with a `decision` become
       * buttons; nodes without are context.
       *
       * Two or three decision nodes per diagram. If everything is clickable,
       * nothing is interesting.
       */
      decision: {
        /** The pressure that forced a choice. Start from the symptom, not the
         *  solution: what went wrong, or would have. */
        why: 'What actually went wrong, in concrete terms. A number or an observed failure beats an adjective.',

        /** What you picked — and, importantly, what you picked it *over*. The
         *  rejected option is half the signal. */
        chose: 'What you chose, and what you rejected. "X over Y, because Z" is the shape that reads as judgment rather than preference.',

        /** What it cost. Every real decision costs something; a decision with no
         *  tradeoff listed reads as one you have not finished thinking about. */
        tradeoff: 'What this cost you. Be specific enough that a reader could decide the other way for their own situation.',

        /** The most valuable field on the site. Write it as a real revision. */
        wouldDo: 'What you would do now, and why. This is the field that signals self-awareness — do not waste it on "add more tests".',
      },
    },
    {
      id: 'service',
      label: 'API',
      sub: 'Fastify',
      col: 1,
      row: 1,
      kind: 'service',
    },
    {
      id: 'store',
      label: 'Postgres',
      sub: 'primary',
      col: 2,
      row: 1,
      // 'store' draws a spine on the left edge; 'external' draws a dashed
      // border — enough to signal "not mine" at a glance.
      kind: 'store',
    },
  ],

  edges: [
    { from: 'client', to: 'service', label: 'POST /thing' },
    // `async: true` renders dashed, for a hop that is eventual rather than
    // request-scoped. Worth being accurate about: it is the difference between
    // a diagram that explains the system and one that just decorates it.
    { from: 'service', to: 'store', label: 'insert' },
  ],

  /** Node ids one representative request travels, in order. The pulse animates
   *  along this path and these edges render in the accent. */
  happyPath: ['client', 'service', 'store'],
}
