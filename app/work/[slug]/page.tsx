import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { MDXRemote } from 'next-mdx-remote/rsc'
import type { PluggableList } from 'unified'
import remarkGfm from 'remark-gfm'
import rehypePrettyCode from 'rehype-pretty-code'

import { profile } from '@/content/profile'
import { getProject } from '@/content/work/projects'
import { caseStudySlugs, getCaseStudy } from '@/lib/work'
import { codeTheme } from '@/lib/code-theme'
import { mdxComponents } from '@/components/mdx/mdxComponents'
import { ArrowRight, ArrowUpRight, Button } from '@/components/ui/Button'
import { SectionLabel } from '@/components/ui/SectionLabel'

/**
 * A case study.
 *
 * These pages exist as their own URLs for one concrete reason: they get pasted
 * into job applications. That drives most of the decisions here — every one is
 * prerendered, the title and description are per-project rather than inherited,
 * and headings carry ids so a link can point at a specific decision.
 *
 * Nothing on this page animates on scroll. The home page reveals sections as you
 * reach them because it is being scanned; an article being *read* should not have
 * its next paragraph fading in underneath the one you are still on. Only the
 * header animates, on load, with CSS — and the diagram's pulse, which waits until
 * it is actually on screen.
 */

/** Any slug not returned by generateStaticParams is a 404, not a render. */
export const dynamicParams = false

export async function generateStaticParams() {
  const slugs = await caseStudySlugs()
  return slugs.map((slug) => ({ slug }))
}

type RouteParams = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: RouteParams): Promise<Metadata> {
  const { slug } = await params
  const project = getProject(slug)
  if (!project) return {}

  // `blurb` is written for the page, where there is room for three sentences.
  // A search result gets about 155 characters, so it is cut on a word boundary
  // rather than shipped long and truncated mid-word by someone else.
  const description = clamp(project.blurb, 155)

  return {
    title: project.title,
    description,
    alternates: { canonical: `/work/${slug}` },
    openGraph: {
      type: 'article',
      title: `${project.title} — ${profile.name}`,
      description,
      url: `/work/${slug}`,
    },
  }
}

/* rehype-pretty-code runs shiki at build time, so the highlighted markup is in
   the prerendered HTML and none of the highlighter reaches the browser. */
const remarkPlugins: PluggableList = [remarkGfm]
const rehypePlugins: PluggableList = [
  [
    rehypePrettyCode,
    {
      theme: codeTheme,
      // The surface comes from `.prose pre` in globals.css instead, so a code
      // block sits on the same canvas as everything else on the page.
      keepBackground: false,
      defaultLang: 'ts',
    },
  ],
]

export default async function CaseStudyPage({ params }: RouteParams) {
  const { slug } = await params
  const study = await getCaseStudy(slug)
  if (!study) notFound()

  const { project, architecture, body, next } = study
  const hasLinks = Boolean(project.links.live || project.links.repo)

  return (
    <>
      <article>
        <header className="border-b border-line pb-12 pt-32 sm:pb-16">
          <div className="shell">
            <Link
              href="/#work"
              className="group rise-in inline-flex items-center gap-2 font-mono text-label uppercase text-dim transition-colors hover:text-accent"
            >
              <ArrowRight className="size-3.5 rotate-180 group-hover:-translate-x-0.5" />
              Selected work
            </Link>

            <h1
              className="rise-in mt-8 max-w-3xl text-h2 font-medium tracking-tight text-ink"
              style={riseDelay(60)}
            >
              {project.title}
            </h1>

            <p
              className="rise-in mt-6 max-w-2xl text-lead leading-relaxed text-muted"
              style={riseDelay(120)}
            >
              {project.blurb}
            </p>

            <dl
              className="rise-in mt-10 grid gap-x-10 gap-y-6 border-t border-line pt-8 sm:grid-cols-3"
              style={riseDelay(180)}
            >
              <Fact label="Year">
                <span className="tnum">{project.year}</span>
              </Fact>
              <Fact label="Role">{project.role}</Fact>
              <Fact label="Stack">
                {/* One line rather than the card's tag pills: here it is
                    reference information, not something to scan across four
                    competing projects. */}
                {project.stack.join(' · ')}
              </Fact>
            </dl>

            <div
              className="rise-in mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 font-mono text-xs"
              style={riseDelay(240)}
            >
              {project.links.live && (
                <a
                  href={project.links.live}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="group inline-flex items-center gap-1.5 text-muted transition-colors hover:text-accent"
                >
                  Live demo
                  <ArrowUpRight />
                </a>
              )}
              {project.links.repo && (
                <a
                  href={project.links.repo}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="group inline-flex items-center gap-1.5 text-muted transition-colors hover:text-accent"
                >
                  Source
                  <ArrowUpRight />
                </a>
              )}

              {/* Said plainly, in the place a reader looks for a demo link.
                  A portfolio that lets you hunt for a link that was never there
                  spends credibility it could have kept by admitting it. */}
              {project.sample && (
                <p className="text-dim">
                  <span className="text-muted">Sample case study</span> — written as a model, not
                  shipped work{hasLinks ? '' : '. Nothing to deploy yet'}.
                </p>
              )}

              {/* Real work with nothing public to point at — client code, a
                  private repo, an app that was never deployed. The reason goes
                  where the button would have been, so its absence reads as a
                  fact rather than as an omission. */}
              {!project.sample && !hasLinks && project.note && (
                <p className="text-dim">{project.note}</p>
              )}
            </div>
          </div>
        </header>

        <div className="shell">
          <div className="prose py-14 sm:py-20">
            <MDXRemote
              source={body}
              components={mdxComponents({ architecture, slug })}
              options={{ mdxOptions: { remarkPlugins, rehypePlugins } }}
            />
          </div>
        </div>
      </article>

      {/* Two exits, in priority order: the next project for someone still
          evaluating, and the résumé for someone who has decided. A case study
          that ends in whitespace ends the visit. */}
      <aside className="border-t border-line">
        <div className="shell band">
          <SectionLabel index="→">Keep reading</SectionLabel>

          <Link href={`/work/${next.slug}`} className="group mt-8 block max-w-2xl">
            <h2 className="text-h2 font-medium tracking-tight text-ink transition-colors group-hover:text-accent">
              {next.title}
            </h2>
            <p className="mt-3 text-lead leading-relaxed text-muted">{next.tagline}</p>
            <span className="mt-5 inline-flex items-center gap-2 font-mono text-sm text-dim transition-colors group-hover:text-accent">
              Read the build
              <ArrowRight />
            </span>
          </Link>

          <div className="mt-14 flex flex-wrap items-center gap-3 border-t border-line pt-10">
            <Button href={profile.resumeUrl} download>
              Résumé
            </Button>
            <Button href={`mailto:${profile.email}`} variant="secondary" external>
              {profile.email}
            </Button>
          </div>
        </div>
      </aside>
    </>
  )
}

/* ────────────────────────────────────────────────────────────────────────── */

function Fact({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <dt className="font-mono text-label uppercase text-dim">{label}</dt>
      <dd className="mt-2 text-sm leading-relaxed text-ink">{children}</dd>
    </div>
  )
}

/** Custom properties are valid inline styles; React's types don't model them. */
function riseDelay(ms: number): React.CSSProperties {
  return { '--rise-delay': `${ms}ms` } as React.CSSProperties
}

function clamp(text: string, max: number): string {
  if (text.length <= max) return text
  const cut = text.slice(0, max)
  return cut.slice(0, cut.lastIndexOf(' ')).replace(/[,;:.]$/, '') + '…'
}
