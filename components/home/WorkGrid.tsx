import { projects } from '@/content/work/projects'
import { ProjectCard } from '@/components/work/ProjectCard'
import { PosterArt } from '@/components/work/PosterArt'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { Reveal, RevealGroup, RevealItem } from '@/components/motion/Reveal'

/**
 * Answers "can you actually build things?" — the 20-second question.
 *
 * Two columns rather than three: four projects divide evenly, and a wider card
 * leaves room for the tagline to be a sentence instead of a fragment. Posters
 * are rendered here, on the server, and handed to each card as children so the
 * generator stays out of the client bundle.
 */
export function WorkGrid() {
  return (
    <section id="work" className="band">
      <div className="shell">
        <Reveal className="max-w-2xl">
          <SectionLabel index="01">Selected work</SectionLabel>

          <h2 className="mt-6 text-h2 font-medium text-ink">
            Four systems, and the reasoning behind them.
          </h2>

          <p className="mt-6 text-lead leading-relaxed text-muted">
            Each one has a full write-up: the constraint that shaped it, what I chose, and what
            the choice cost. Start with whichever problem looks most like yours.
          </p>

          {/* Said once, up front. Three of these are personal or university
              builds in private repos and one is client work inside a private
              ServiceNow instance — so there is no live URL to click. Stating
              that here is better than four cards that each look like they are
              missing a button. */}
          <p className="mt-4 text-sm leading-relaxed text-dim">
            None of the four have a public demo — one is client work, the rest were never
            deployed. Rather than link somewhere dead, each write-up says which it is and shows
            the code and the reasoning instead.
          </p>
        </Reveal>

        <RevealGroup
          className="mt-12 grid gap-5 sm:gap-6 md:grid-cols-2"
          delayChildren={0.05}
        >
          {projects.map((project) => (
            <RevealItem key={project.slug} className="flex">
              <ProjectCard project={project}>
                <PosterArt slug={project.slug} label={project.slug} />
              </ProjectCard>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  )
}
