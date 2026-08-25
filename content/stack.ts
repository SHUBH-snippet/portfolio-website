/**
 * Copy and data for the Stack section.
 *
 * Rendered as one continuous spine rather than two columns of logos, because the
 * claim being made is *continuity* — that the same person goes from schema to
 * pixel. Two side-by-side lists labelled "Frontend" and "Backend" illustrate the
 * opposite of that, which is why almost every portfolio that uses them reads as
 * "I know some things" rather than "I can own a feature."
 *
 * The order is a running system read top to bottom: closest to the person using
 * it first, foundation last.
 *
 * Every tool listed here appears in a project on this site or in six months of
 * internship work. Nothing is here because it looks good in a list.
 */

export interface StackLayer {
  id: string
  /** Node label on the spine. Two to four characters — it sits in a 7px gutter. */
  label: string
  /** What this layer is, in one word or two. */
  title: string
  /** What I actually do here. One sentence, specific enough to be questioned. */
  blurb: string
  /**
   * Ordered by how much I have actually used them, not by how they look in a
   * list. That ordering is the honest part and it is worth preserving.
   */
  tools: string[]
}

export const stack = {
  label: 'Stack',
  headline: 'I do not hand off',
  headlineAccent: 'at a layer boundary.',
  lead: 'The interesting bugs live where two layers meet — a total that is right in the component and wrong in the export, a query that is fast until the index stops being used. Building across all four is what makes those findable instead of somebody else’s problem.',
  /**
   * The honest caveat, and deliberately not buried. Anyone senior reads a stack
   * list assuming it is inflated; saying which parts are shallow is both more
   * credible and much easier to defend in an interview than a flat list.
   */
  note: 'Within each row these are ordered by real use, so the last item is one I have used once rather than one I would claim to know well — TypeScript and Next.js are on this row because this site is where I learned them. Delivery is the thinnest layer and I would rather say so than pad it: I have not run a CI pipeline or shipped a container in anger yet, and that is the next gap I am closing.',
  layers: [
    {
      id: 'ui',
      label: 'UI',
      title: 'Interface',
      blurb:
        'Components that survive real content, and keyboard paths that work before anyone asks for them.',
      tools: [
        'React',
        'JavaScript',
        'HTML · CSS',
        'Tailwind',
        'Bootstrap',
        'TypeScript',
        'Next.js',
      ],
    },
    {
      id: 'api',
      label: 'API',
      title: 'Services',
      blurb:
        'Validation at the edge, one obvious place per rule, and failures returned as something the caller can act on.',
      tools: ['Node', 'Express', 'REST APIs', 'Auth · sessions', 'ServiceNow', 'Script Includes'],
    },
    {
      id: 'data',
      label: 'DATA',
      title: 'Persistence',
      blurb:
        'Schema first. Most of what an app can and cannot do cheaply was decided before any of it was written.',
      tools: ['SQL', 'MongoDB', 'PostgreSQL', 'MySQL', 'Indexes · query plans', 'SQLite'],
    },
    {
      id: 'ship',
      label: 'SHIP',
      title: 'Delivery',
      blurb: 'Not finished until it runs somewhere other than my machine and says so when it breaks.',
      tools: ['Git', 'GitHub', 'npm', 'Postman', 'Vercel', 'Browser devtools'],
    },
  ] satisfies StackLayer[],
}
