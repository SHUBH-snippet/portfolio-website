import Link from 'next/link'
import { approach } from '@/content/approach'
import { getArchitecture } from '@/content/work/architectures'
import { getProject } from '@/content/work/projects'
import { ArchitectureDiagram } from '@/components/work/ArchitectureDiagram'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { ArrowRight } from '@/components/ui/Button'
import { Reveal } from '@/components/motion/Reveal'

/**
 * The centerpiece, and the reason the site exists.
 *
 * It lives on the home page rather than only inside case studies because most
 * visitors never click through to a subpage — so the one thing that
 * differentiates this portfolio has to be reachable by scrolling alone.
 */
export function Approach() {
  const architecture = getArchitecture(approach.featured)
  const project = getProject(approach.featured)

  // Both come from the same slug, so this only fires on a typo — but it fires
  // at build time rather than rendering an empty section in production.
  if (!architecture || !project) {
    throw new Error(
      `Approach: no project or architecture for featured slug "${approach.featured}". ` +
        `Check FEATURED_SLUG in content/work/projects.ts.`,
    )
  }

  return (
    <section id="approach" className="band border-t border-line">
      <div className="shell">
        <Reveal className="max-w-2xl">
          <SectionLabel index="02">{approach.label}</SectionLabel>

          <h2 className="mt-6 text-h2 font-medium text-ink">
            <span className="block">{approach.headline}</span>
            <span className="block text-accent">{approach.headlineAccent}</span>
          </h2>

          <p className="mt-6 text-lead leading-relaxed text-muted">{approach.lead}</p>
        </Reveal>

        {/* Interaction hint sits with the project attribution, so the strip
            above the diagram answers both "what am I looking at" and "what can
            I do with it" in one line. */}
        <Reveal delay={0.1} className="mt-12">
          <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 border-b border-line pb-3">
            <p className="font-mono text-label uppercase">
              <span className="text-dim">System</span>{' '}
              <span className="text-line-bright">/</span>{' '}
              <span className="text-ink">{project.title}</span>
            </p>
            <p aria-hidden className="hidden font-mono text-label uppercase text-dim md:block">
              {approach.hint}
            </p>
          </div>

          <ArchitectureDiagram
            architecture={architecture}
            idPrefix="home"
            className="mt-8"
          />
        </Reveal>

        <Reveal delay={0.15} className="mt-10">
          <Link
            href={`/work/${project.slug}`}
            className="group inline-flex items-center gap-2 font-mono text-sm text-muted transition-colors hover:text-accent"
          >
            Read the full {project.title} build
            <ArrowRight />
          </Link>
        </Reveal>
      </div>
    </section>
  )
}
