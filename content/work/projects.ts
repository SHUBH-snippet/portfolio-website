/**
 * Card-level metadata for every case study. Deliberately separate from
 * `architectures.ts`: this file is small enough to import anywhere (grid, nav,
 * sitemap, OG images) without dragging the diagram prose along with it.
 *
 * ─────────────────────────────────────────────────────────────────────────────
 * All four are real builds, so `sample` is false everywhere and no
 * "sample case study" badge renders.
 *
 * `links` is still empty on every one, and that is a deliberate call rather
 * than an oversight: the internship work lives inside a client's ServiceNow
 * instance, and the three application builds were never deployed or pushed
 * public. A dead link on a portfolio is worse than no link at all, so instead
 * of a broken button each card carries a `note` that says plainly why there
 * isn't one. Fill in `links` the moment something is live — the buttons appear
 * on their own and the note disappears.
 *
 * `year` is the one field here not taken from the résumé, which doesn't date
 * the projects. Correct any that are off.
 * ─────────────────────────────────────────────────────────────────────────────
 */

export interface Project {
  slug: string
  title: string
  /** One line, shown on the card. Concrete over clever. */
  tagline: string
  /** Two or three sentences, shown on the case-study header. */
  blurb: string
  year: string
  role: string
  /** Four or five, ordered front to back. Longer lists read as a CV, not a choice. */
  stack: string[]
  links: { live?: string; repo?: string }
  /**
   * Why there is no live or source link. Rendered in place of the link buttons,
   * so an absent demo reads as a reason rather than as something missing.
   * Omit it once `links` is populated.
   */
  note?: string
  /** True while this is written-as-a-model rather than shipped. */
  sample: boolean
}

export const projects: Project[] = [
  {
    slug: 'ai-job-portal',
    title: 'AI Job Portal',
    tagline: 'Ranking candidates against a role without pretending it is magic',
    blurb:
      'A job portal with two audiences that want opposite things: seekers want a short, relevant list, recruiters want to see everyone who applied. The interesting work was the matching — deciding what "AI-powered" should actually mean when the honest answer is a scoring pass over structured skill data, and then making the recruiter dashboard fast enough to be used daily.',
    year: '2026',
    role: 'Solo — data model, API, both dashboards',
    stack: ['React', 'Tailwind CSS', 'Node · Express', 'MongoDB', 'REST API'],
    links: {},
    note: 'Built as a personal project; never deployed, so there is no live link.',
    sample: false,
  },
  {
    slug: 'itsm-automation',
    title: 'ITSM Automation',
    tagline: 'Six months making incident and change workflows run themselves',
    blurb:
      'My internship at Bangmetric, and the first system I worked on that other people depended on. I configured ServiceNow for incident, problem and change management, moved manual steps into Flow Designer and Business Rules, and built the REST integrations that let the platform exchange data with systems outside it. The lesson was that on a platform this configurable, restraint is the skill.',
    year: '2025 – 2026',
    role: 'ServiceNow Developer Intern — Bangmetric LLC',
    stack: ['ServiceNow', 'Flow Designer', 'Business Rules', 'Script Includes', 'REST APIs'],
    links: {},
    note: 'Client work inside a private ServiceNow instance — nothing public to link to.',
    sample: false,
  },
  {
    slug: 'ecommerce-platform',
    title: 'E-Commerce Platform',
    tagline: 'Cart to order, with the database enforcing the rules',
    blurb:
      'A storefront with accounts, a cart, checkout and an admin panel for products and orders. Money and stock are the reason this one is built on SQL: an order that half-exists is a real problem, and the constraint I wanted was the kind a schema can enforce rather than one I have to remember to check in application code.',
    year: '2025',
    role: 'Solo — schema, API, storefront, admin',
    stack: ['React', 'Node · Express', 'SQL', 'Sessions · auth', 'HTML · CSS'],
    links: {},
    note: 'A university-term build, kept in a private repo — no live deployment.',
    sample: false,
  },
  {
    slug: 'expense-tracker',
    title: 'Expense Tracker',
    tagline: 'A dashboard that aggregates in the database, not the browser',
    blurb:
      'Transaction tracking with category tags, a charted dashboard, and exports to PDF or CSV. It started as a table and a few charts, and became an exercise in deciding where work belongs: the browser was doing arithmetic the database is better at, and generating a report is a job for the server, not the tab you have open.',
    year: '2024',
    role: 'Solo — schema, aggregation queries, charts, export',
    stack: ['React', 'Node · Express', 'PostgreSQL', 'SQL aggregation', 'PDF · CSV export'],
    links: {},
    note: 'A personal build, private repo — no live deployment.',
    sample: false,
  },
]

/** The project whose diagram appears on the home page. */
export const FEATURED_SLUG = 'ai-job-portal'

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug)
}

export const projectSlugs = projects.map((p) => p.slug)
