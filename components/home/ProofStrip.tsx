import { proofPoints } from '@/content/profile'
import { RevealGroup, RevealItem } from '@/components/motion/Reveal'

/**
 * Four facts, readable in about three seconds. Its only job is to earn the next
 * scroll — so no animation beyond a quiet fade, and no decoration.
 *
 * The two-row subgrid is load-bearing, not clever. These strings come from
 * `profile.ts`, so their length is whatever the person editing it types: a value
 * that wraps to two lines ("TS · Node · Postgres" on a phone) would drop its
 * label below the label of the cell beside it. Inheriting the row tracks from
 * the parent grid means every value in a row band shares a height and every
 * label sits on the same line, at any string length.
 */
export function ProofStrip() {
  return (
    <section aria-label="At a glance" className="border-y border-line bg-surface/30">
      <RevealGroup className="shell grid grid-cols-2 grid-rows-[repeat(4,auto)] divide-line md:grid-cols-4 md:grid-rows-[repeat(2,auto)] md:divide-x">
        {proofPoints.map((point) => (
          <RevealItem
            key={point.id}
            className="row-span-2 grid grid-rows-subgrid border-b border-line px-1 py-6 md:border-b-0 md:px-6 md:py-8 md:first:pl-0 md:last:pr-0"
          >
            <div className="text-h3 font-medium tracking-tight text-ink tnum">{point.value}</div>
            <div className="mt-1.5 font-mono text-label uppercase text-dim">{point.label}</div>
          </RevealItem>
        ))}
      </RevealGroup>
    </section>
  )
}
