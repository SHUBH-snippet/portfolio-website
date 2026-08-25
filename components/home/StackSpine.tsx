import { stack } from '@/content/stack'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { Reveal } from '@/components/motion/Reveal'

/**
 * The stack, drawn as one vertical spine from UI down to SHIP rather than as two
 * columns of logos. The single connecting line is the whole argument of the
 * section — that these four layers are one person's job, not a handoff — so it is
 * literal: a rail runs unbroken through every node from the first layer to the
 * last.
 *
 * A server component. It has no state and no interactivity; the only motion is
 * the shared scroll reveal, whose client boundary is the <Reveal> wrapper alone.
 */
export function StackSpine() {
  return (
    <section id="stack" className="band border-t border-line">
      <div className="shell">
        <Reveal className="max-w-2xl">
          <SectionLabel index="03">{stack.label}</SectionLabel>

          <h2 className="mt-6 text-h2 font-medium text-ink">
            <span className="block">{stack.headline}</span>
            <span className="block text-accent">{stack.headlineAccent}</span>
          </h2>

          <p className="mt-6 text-lead leading-relaxed text-muted">{stack.lead}</p>
        </Reveal>

        {/* One <Reveal> around the whole list rather than a staggered
            RevealGroup. Two reasons: RevealItem renders a <div>, which is not
            valid inside an <ol> (and would sit outside the group's
            direct-child selector, leaving every row at opacity 0) — and a
            single continuous spine that assembles itself in four pieces
            undercuts the thing the section is claiming. */}
        <Reveal delay={0.05} className="mt-14">
          <ol className="relative">
            {/* The unbroken rail. Insets top and bottom by half a node so it
                begins and ends at the first and last markers rather than
                floating past them. */}
            <span
              aria-hidden
              className="absolute left-[7px] top-4 bottom-4 w-px bg-line-bright md:left-[calc(9rem+7px)]"
            />

            {stack.layers.map((layer) => (
              <li
                key={layer.id}
                className="relative grid grid-cols-[auto_1fr] gap-x-5 py-6 md:grid-cols-[9rem_1fr] md:gap-x-0"
              >
                {/* Layer tag. On desktop it sits left of the rail, so the
                    spine reads as a labelled axis; on mobile it moves inline
                    above the node to keep the rail against the edge. */}
                <span className="col-start-2 mb-3 font-mono text-label uppercase text-dim md:col-start-1 md:mb-0 md:pr-8 md:pt-0.5 md:text-right">
                  {layer.label}
                </span>

                {/* Node marker, centred on the rail. */}
                <span
                  aria-hidden
                  className="absolute left-0 top-7 size-3.5 rounded-full border border-line-bright bg-surface md:left-[9rem]"
                >
                  <span className="absolute inset-[3px] rounded-full bg-line-bright" />
                </span>

                <div className="col-start-2 pl-8 md:pl-10">
                  <h3 className="text-h3 font-medium tracking-tight text-ink">{layer.title}</h3>
                  <p className="mt-2 max-w-lg text-sm leading-relaxed text-muted">{layer.blurb}</p>

                  <ul className="mt-4 flex flex-wrap gap-1.5">
                    {layer.tools.map((tool) => (
                      <li
                        key={tool}
                        className="rounded-sm border border-line bg-canvas/50 px-2 py-1 font-mono text-label uppercase text-dim"
                      >
                        {tool}
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </Reveal>

        {/* The "these are ordered by real use" caveat. Kept quiet but present —
            for this audience the admission reads as confidence. */}
        <Reveal delay={0.1} className="mt-10 max-w-2xl border-t border-line pt-6">
          <p className="text-sm leading-relaxed text-dim">{stack.note}</p>
        </Reveal>
      </div>
    </section>
  )
}
