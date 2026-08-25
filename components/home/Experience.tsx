import Link from 'next/link'
import { experience } from '@/content/experience'
import { cn } from '@/lib/cn'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { ArrowRight } from '@/components/ui/Button'
import { Reveal, RevealGroup, RevealItem } from '@/components/motion/Reveal'

/**
 * Answers the question a project grid cannot: "has anyone paid you to do this,
 * and are you qualified?"
 *
 * Deliberately placed after Stack rather than near the top. A recruiter who has
 * already seen the work and the reasoning reads "six-month internship" as
 * context; one who sees it first reads it as a ceiling. The credentials support
 * the evidence, they don't lead it.
 *
 * Laid out as a period/detail two-column grid — the same register as the case
 * study header — so dates stay in a scannable column on desktop and stack above
 * their content on mobile without a breakpoint-specific component.
 *
 * A server component, and it must stay one: the home route's JS budget has almost
 * no headroom left. The only client boundaries here are the <Reveal> wrappers,
 * which take `children` untouched.
 */
export function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-heading" className="band border-t border-line">
      <div className="shell">
        <Reveal className="max-w-2xl">
          <SectionLabel index="04">{experience.label}</SectionLabel>

          <h2 id="experience-heading" className="mt-6 text-h2 font-medium text-ink">
            <span className="block">{experience.headline}</span>
            <span className="block text-accent">{experience.headlineAccent}</span>
          </h2>

          <p className="mt-6 text-lead leading-relaxed text-muted">{experience.lead}</p>
        </Reveal>

        {/* ── The job ─────────────────────────────────────────────────── */}
        <RevealGroup className="mt-10 divide-y divide-line" delayChildren={0.05}>
          {experience.roles.map((role) => (
            <RevealItem key={role.org}>
              <Row period={role.period}>
                <h3 className="text-h3 font-medium tracking-tight text-ink">{role.title}</h3>
                <p className="mt-1.5 font-mono text-xs uppercase tracking-widest text-accent">
                  {role.org}
                  <span className="text-dim"> · {role.place}</span>
                </p>

                <ul className="mt-5 space-y-2.5">
                  {role.points.map((point) => (
                    <li
                      key={point.slice(0, 24)}
                      className="relative pl-5 text-sm leading-relaxed text-muted"
                    >
                      {/* Square marker, matching the prose lists in a case study
                          rather than a browser default disc. */}
                      <span
                        aria-hidden
                        className="absolute left-0 top-[0.6em] size-[5px] rounded-[1px] bg-line-bright"
                      />
                      {point}
                    </li>
                  ))}
                </ul>

                {role.caseStudy && (
                  <Link
                    href={`/work/${role.caseStudy}`}
                    className="group mt-6 inline-flex items-center gap-2 font-mono text-xs text-muted transition-colors hover:text-accent"
                  >
                    Read what I built
                    <ArrowRight />
                  </Link>
                )}
              </Row>
            </RevealItem>
          ))}
        </RevealGroup>

        {/* ── Education ───────────────────────────────────────────────── */}
        <Reveal delay={0.05} className="mt-16">
          <h3 className="font-mono text-label uppercase tracking-widest text-dim">Education</h3>
        </Reveal>

        <RevealGroup className="divide-y divide-line" delayChildren={0.05}>
          {experience.education.map((study) => (
            <RevealItem key={study.org}>
              <Row period={study.period}>
                <p className="text-base font-medium text-ink">{study.qualification}</p>
                <p className="mt-1.5 font-mono text-xs uppercase tracking-widest text-muted">
                  {study.org}
                  <span className="text-dim"> · {study.place}</span>
                </p>
                {study.detail && (
                  <p className="mt-3 max-w-2xl text-sm leading-relaxed text-dim">{study.detail}</p>
                )}
              </Row>
            </RevealItem>
          ))}
        </RevealGroup>

        {/* ── Certifications ──────────────────────────────────────────── */}
        <Reveal delay={0.05} className="mt-16">
          <h3 className="font-mono text-label uppercase tracking-widest text-dim">
            Certifications
          </h3>
        </Reveal>

        <RevealGroup
          className="mt-6 grid gap-px overflow-hidden rounded-md border border-line bg-line sm:grid-cols-2"
          delayChildren={0.05}
        >
          {experience.certifications.map((cert, i) => (
            <RevealItem
              key={cert.name}
              // An odd count leaves a hole in a two-column grid, and because the
              // hairlines here are a 1px gap over a line-coloured container, that
              // hole shows up as a grey rectangle — it reads as a broken cell
              // rather than empty space. Spanning the last card fills the row.
              // Self-correcting: add a sixth certification and the span drops out.
              className={cn(
                'flex',
                isLastOfOddSet(i, experience.certifications.length) && 'sm:col-span-2',
              )}
            >
              {/* Same 1px-gap-over-a-line-background trick as the practices grid:
                  one set of hairlines, no doubling at the seams. */}
              <div className="flex w-full flex-col justify-between gap-3 bg-canvas p-5">
                <p className="text-sm leading-snug text-ink">{cert.name}</p>
                <p className="font-mono text-label uppercase text-dim">{cert.issuer}</p>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>

        <Reveal delay={0.1} className="mt-10 max-w-2xl border-t border-line pt-6">
          <p className="text-sm leading-relaxed text-dim">{experience.availabilityNote}</p>
        </Reveal>
      </div>
    </section>
  )
}

/**
 * Date column beside content. `minmax(0,…)` on the second track so a long
 * unbroken string can't push the grid wider than its container — the failure mode
 * that shows up as a horizontal scrollbar on the whole page.
 *
 * The rules between rows come from `divide-y` on the group above, not from a
 * `first:border-t-0` here: each Row is wrapped in its own <RevealItem>, so every
 * one of them is a first child and the variant would never fire.
 */
function Row({ period, children }: { period: string; children: React.ReactNode }) {
  return (
    <div className="grid gap-x-8 gap-y-3 py-8 md:grid-cols-[11rem_minmax(0,1fr)]">
      <p className="font-mono text-label uppercase text-dim tnum md:pt-1">{period}</p>
      <div>{children}</div>
    </div>
  )
}

/** True for the final item of an odd-length set — the one that leaves the hole. */
function isLastOfOddSet(index: number, length: number): boolean {
  return length % 2 === 1 && index === length - 1
}
