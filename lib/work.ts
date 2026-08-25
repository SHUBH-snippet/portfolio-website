import { readFile, readdir } from 'node:fs/promises'
import path from 'node:path'
import matter from 'gray-matter'
import { getProject, projects, type Project } from '@/content/work/projects'
import { getArchitecture } from '@/content/work/architectures'
import type { Architecture } from '@/lib/diagram'

/**
 * Loads a case study off disk.
 *
 * ─── Why the MDX files carry no frontmatter ──────────────────────────────────
 * Title, year, role, stack and links already live in `content/work/projects.ts`,
 * because the home-page grid, the sitemap and the OG images need them without
 * reading four MDX files. Repeating any of it in frontmatter would create two
 * places to edit and one of them would quietly go stale — so frontmatter is
 * rejected outright rather than merged, with an error that names the right file.
 *
 * gray-matter is still parsed rather than skipped: without it, a frontmatter
 * block added out of habit renders as a literal `---` rule and a line of stray
 * text, which looks like a content bug rather than a wiring mistake.
 *
 * Server-only by construction — `node:fs` cannot resolve in a client bundle.
 */

const WORK_DIR = path.join(process.cwd(), 'content', 'work')

/** Directories under content/work that are scaffolding, not case studies. */
const NOT_CASE_STUDIES = new Set(['_TEMPLATE'])

export interface CaseStudy {
  project: Project
  architecture: Architecture
  /**
   * Raw MDX. Compiled by the route rather than here, so the components map can
   * close over this study's architecture and `<Architecture />` needs no props.
   */
  body: string
  /** Next in `projects` order, wrapping — a dead end at the bottom of a case study
   *  is a lost visitor. */
  next: Project
}

export async function getCaseStudy(slug: string): Promise<CaseStudy | null> {
  const project = getProject(slug)
  // Not a typo, an unknown URL. The route turns this into a 404.
  if (!project) return null

  const architecture = getArchitecture(slug)
  if (!architecture) {
    throw new Error(
      `Case study "${slug}" has no architecture. Add content/work/${slug}/architecture.ts ` +
        `and register it in content/work/architectures.ts.`,
    )
  }

  const file = path.join(WORK_DIR, slug, 'index.mdx')

  let raw: string
  try {
    raw = await readFile(file, 'utf8')
  } catch {
    throw new Error(
      `Case study "${slug}" is listed in content/work/projects.ts but has no prose. ` +
        `Create content/work/${slug}/index.mdx — copy content/work/_TEMPLATE/index.mdx to start.`,
    )
  }

  const { data, content } = matter(raw)
  assertNoFrontmatter(slug, data)
  assertBody(slug, content)

  // Wraps around the end of the list. The `?? project` only fires on a
  // one-project site, where the honest answer to "what's next" is itself.
  const index = projects.indexOf(project)
  const next = projects[(index + 1) % projects.length] ?? project

  return { project, architecture, body: content, next }
}

/**
 * Every slug the route should prerender, checked against the filesystem first.
 *
 * The check lives here rather than in a module-level loop (the pattern
 * `architectures.ts` uses) because reading a directory is async and top-level
 * await in a module the client graph can touch is a needless hazard. This runs
 * during `generateStaticParams`, which is still build time.
 */
export async function caseStudySlugs(): Promise<string[]> {
  const entries = await readdir(WORK_DIR, { withFileTypes: true })
  const onDisk = new Set(
    entries
      .filter((e) => e.isDirectory() && !NOT_CASE_STUDIES.has(e.name))
      .map((e) => e.name),
  )

  const declared = new Set(projects.map((p) => p.slug))

  const orphans = [...onDisk].filter((slug) => !declared.has(slug))
  if (orphans.length > 0) {
    throw new Error(
      `content/work/ contains ${orphans.map((s) => `"${s}"`).join(', ')} with no entry in ` +
        `projects.ts, so nothing links to it and it will never be built. Add it there, ` +
        `rename it to _TEMPLATE, or delete it.`,
    )
  }

  const missing = [...declared].filter((slug) => !onDisk.has(slug))
  if (missing.length > 0) {
    throw new Error(
      `projects.ts lists ${missing.map((s) => `"${s}"`).join(', ')} with no directory under ` +
        `content/work/. Each project needs content/work/<slug>/{index.mdx,architecture.ts}.`,
    )
  }

  return projects.map((p) => p.slug)
}

/* ──────────────────────────── Content guards ────────────────────────────── */

function assertNoFrontmatter(slug: string, data: Record<string, unknown>) {
  const keys = Object.keys(data)
  if (keys.length === 0) return

  throw new Error(
    `content/work/${slug}/index.mdx has frontmatter (${keys.join(', ')}). ` +
      `Case-study metadata lives in content/work/projects.ts so the grid, sitemap and OG ` +
      `images can read it without opening the MDX. Move those fields there and delete the block.`,
  )
}

function assertBody(slug: string, body: string) {
  const problems: string[] = []

  if (body.trim().length === 0) {
    problems.push('it is empty')
  }

  // The diagram is the whole point of a case study on this site. Shipping one
  // without it is the failure worth catching at build time.
  if (!/<Architecture\b/.test(body)) {
    problems.push('it never renders <Architecture />, so the diagram would be missing')
  }

  // The page template owns the <h1>. A second one flattens the document outline,
  // which is a real accessibility regression and an easy one to introduce.
  const h1 = body.match(/^#[^#]/m)
  if (h1) {
    problems.push('it starts a level-1 heading with "# " — the page renders the title, so use "## "')
  }

  if (problems.length > 0) {
    throw new Error(
      `content/work/${slug}/index.mdx is not a valid case study:\n` +
        problems.map((p) => `  · ${p}`).join('\n'),
    )
  }
}
