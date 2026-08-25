import { team } from '@/content/team'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { Reveal, RevealGroup, RevealItem } from '@/components/motion/Reveal'

/**
 * "How I work on a team" — the section that matters most for a full-time hire and
 * that almost no early-career portfolio includes.
 *
 * Each practice is a claim plus a tell: the second sentence names an observable
 * behaviour, because a habit you can't check is just an adjective. Rendered as a
 * two-column grid of four, so the whole set is scannable without becoming a wall.
 *
 * Server component; the only motion is the staggered reveal.
 */
export function TeamSection() {
  return (
    <section
      aria-labelledby="team-heading"
      className="band border-t border-line bg-surface/20"
    >
      <div className="shell">
        <Reveal className="max-w-2xl">
          <SectionLabel index="05">{team.label}</SectionLabel>

          <h2 id="team-heading" className="mt-6 text-h2 font-medium text-ink">
            <span className="block">{team.headline}</span>
            <span className="block text-accent">{team.headlineAccent}</span>
          </h2>

          <p className="mt-6 text-lead leading-relaxed text-muted">{team.lead}</p>
        </Reveal>

        <RevealGroup
          className="mt-12 grid gap-px overflow-hidden rounded-md border border-line bg-line sm:grid-cols-2"
          delayChildren={0.05}
        >
          {team.practices.map((practice) => (
            <RevealItem key={practice.n} className="flex">
              {/* The 1px gap over a line-coloured background is what draws the
                  hairline rules between cells — cheaper and more even than
                  per-cell borders that would double up at the seams. */}
              <article className="flex flex-col bg-canvas p-6 sm:p-8">
                <span className="font-mono text-label uppercase text-accent tnum">
                  {practice.n}
                </span>
                <h3 className="mt-4 text-h3 font-medium leading-snug tracking-tight text-ink">
                  {practice.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{practice.body}</p>
              </article>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  )
}
