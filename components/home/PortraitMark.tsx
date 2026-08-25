import { roundedPath, type Point } from '@/lib/diagram'
import { cn } from '@/lib/cn'

/**
 * The generated stand-in for a portrait photo, seeded from the name.
 *
 * Same reasoning as PosterArt, and deliberately the same visual family: a wash,
 * the lattice, and orthogonal traces drawn with `roundedPath` from lib/diagram.
 * It differs in composition, not palette — no accent, because globals.css
 * reserves that, and an accented block in the About section would compete with
 * the CTAs for no reason.
 *
 * The traces are confined to a top and a bottom band so the middle stays clear
 * for the initials; nothing is positioned by eye, so any name produces a legible
 * mark. Deterministic from the seed, which means it is identical between server
 * and client (no hydration mismatch) and stable across builds.
 *
 * A server component — the PRNG below never reaches the browser, only the ~1kB
 * of SVG it emits.
 */

const SIZE = 200
const LATTICE = 20
/** Rows the geometry may occupy. Rows 4–6 are left empty for the initials. */
const TOP_BAND = [1, 2, 3]
const BOTTOM_BAND = [7, 8, 9]

/** FNV-1a, same as PosterArt — stable for a given string in any runtime. */
function seedFrom(input: string): number {
  let h = 0x811c9dc5
  for (let i = 0; i < input.length; i += 1) {
    h ^= input.charCodeAt(i)
    h = Math.imul(h, 0x01000193)
  }
  return h >>> 0
}

/** mulberry32. */
function makeRng(seed: number): () => number {
  let a = seed || 1
  return () => {
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function pick<T>(items: T[], rand: () => number): T {
  // `!` is safe for the fixed-length band arrays above, and the fallback keeps
  // noUncheckedIndexedAccess honest if someone shortens one to nothing.
  return items[Math.floor(rand() * items.length)] ?? items[0]!
}

/**
 * One trace across its band: enters off the left edge, makes a single jog to a
 * neighbouring row inside the same band, exits off the right. Overshooting both
 * edges by 8px means the frame crops it rather than it stopping mid-air.
 */
function buildTrace(band: number[], rand: () => number): { d: string; joint: Point } {
  const from = pick(band, rand)
  const to = pick(
    band.filter((row) => row !== from),
    rand,
  )
  const x = (3 + Math.floor(rand() * 4)) * LATTICE

  const points: Point[] = [
    { x: -8, y: from * LATTICE },
    { x, y: from * LATTICE },
    { x, y: to * LATTICE },
    { x: SIZE + 8, y: to * LATTICE },
  ]

  return { d: roundedPath(points, 10), joint: { x, y: to * LATTICE } }
}

export function PortraitMark({
  seed,
  initials,
  className,
}: {
  /** Any stable string. The name, so the mark changes once the name is filled in. */
  seed: string
  /** One or two letters. Pass '' to render the geometry alone. */
  initials: string
  className?: string
}) {
  const rand = makeRng(seedFrom(seed))
  const traces = [buildTrace(TOP_BAND, rand), buildTrace(BOTTOM_BAND, rand)]

  const cx = 0.3 + rand() * 0.4
  const cy = 0.24 + rand() * 0.36

  // Derived from the seed rather than useId() so the markup is cacheable and
  // identical on both sides of hydration. Non-alphanumerics are stripped because
  // the seed is a human name and ids may not contain spaces.
  const key = seed.toLowerCase().replace(/[^a-z0-9]+/g, '-') || 'unseeded'
  const wash = `mark-${key}-wash`
  const grid = `mark-${key}-grid`

  return (
    <svg
      aria-hidden
      viewBox={`0 0 ${SIZE} ${SIZE}`}
      preserveAspectRatio="xMidYMid slice"
      className={cn('block size-full', className)}
    >
      <defs>
        <radialGradient id={wash} cx={cx} cy={cy} r={0.9}>
          <stop offset="0%" stopColor="var(--color-surface-2)" />
          <stop offset="55%" stopColor="var(--color-surface)" />
          <stop offset="100%" stopColor="var(--color-canvas)" />
        </radialGradient>

        <pattern id={grid} width={LATTICE} height={LATTICE} patternUnits="userSpaceOnUse">
          <path
            d={`M ${LATTICE} 0 V ${LATTICE} H 0`}
            fill="none"
            stroke="var(--color-line)"
            strokeWidth={0.5}
          />
        </pattern>
      </defs>

      <rect width={SIZE} height={SIZE} fill={`url(#${wash})`} />
      <rect width={SIZE} height={SIZE} fill={`url(#${grid})`} opacity={0.6} />

      {traces.map((trace, i) => (
        <g key={i === 0 ? 'top' : 'bottom'}>
          <path
            d={trace.d}
            fill="none"
            stroke="var(--color-line-bright)"
            strokeWidth={1}
            opacity={i === 0 ? 1 : 0.55}
          />
          {/* Node marker on the jog, matching the diagram's junction squares. */}
          <rect
            x={trace.joint.x - 3}
            y={trace.joint.y - 3}
            width={6}
            height={6}
            rx={1.5}
            fill="var(--color-surface-2)"
            stroke="var(--color-line-bright)"
            strokeWidth={1}
          />
        </g>
      ))}

      {initials ? (
        <>
          {/* Rules flanking the initials, so the middle band reads as a labelled
              row rather than as empty space. */}
          <path
            d={`M 22 100 H 58 M 142 100 H 178`}
            stroke="var(--color-line-bright)"
            strokeWidth={1}
            opacity={0.7}
          />
          <text
            x={SIZE / 2}
            y={100}
            className="font-mono"
            fontSize={40}
            letterSpacing={2}
            textAnchor="middle"
            dominantBaseline="central"
            fill="var(--color-muted)"
          >
            {initials}
          </text>
        </>
      ) : null}
    </svg>
  )
}
