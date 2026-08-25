import { roundedPath, type Point } from '@/lib/diagram'
import { cn } from '@/lib/cn'

/**
 * Deterministic poster art, generated from the project slug.
 *
 * The brief was "no grey boxes on day one" — the work grid has to look finished
 * before a single screen recording exists. Two constraints shaped this:
 *
 *  1. **No colour variety.** globals.css reserves the accent for five specific
 *     things, and four rainbow posters would break that on the most prominent
 *     section of the page. So the posters differ by *geometry*, not hue: same
 *     palette, a different figure each time.
 *  2. **It should echo the architecture diagram.** The traces are drawn with
 *     `roundedPath` from lib/diagram — the same corner-cutting used by the real
 *     edge routing — so the posters read as a quieter member of the same family
 *     rather than as generic abstract art.
 *
 * Rendered on the server: this file's logic never reaches the browser, only the
 * ~2kB of SVG markup it produces.
 */

const W = 320
const H = 200
const LATTICE = 20
/** Rows 1–9 of a 10-row lattice, so no trace sits on the outer edge. */
const ROWS = [1, 2, 3, 4, 5, 6, 7, 8, 9]
const TRACE_COUNT = 6

/** FNV-1a. Stable for the same string in any runtime, which is the whole point. */
function seedFrom(slug: string): number {
  let h = 0x811c9dc5
  for (let i = 0; i < slug.length; i += 1) {
    h ^= slug.charCodeAt(i)
    h = Math.imul(h, 0x01000193)
  }
  return h >>> 0
}

/** mulberry32 — small, fast, and good enough for placing rectangles. */
function makeRng(seed: number): () => number {
  let a = seed || 1
  return () => {
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function shuffle<T>(items: T[], rand: () => number): T[] {
  const out = [...items]
  for (let i = out.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rand() * (i + 1))
    const a = out[i]!
    const b = out[j]!
    out[i] = b
    out[j] = a
  }
  return out
}

/**
 * One orthogonal trace across the poster: enters off the left edge, makes up to
 * two right-angle jogs, exits off the right. Overshooting both edges by 8px
 * means the lines are cropped by the frame instead of stopping inside it, which
 * is what makes it read as a detail of something larger.
 */
function buildTrace(row: number, rand: () => number): { d: string; vertices: Point[] } {
  const points: Point[] = [{ x: -8, y: row * LATTICE }]
  const vertices: Point[] = []
  let y = row
  let x = 0

  for (let jog = 0; jog < 2; jog += 1) {
    x += (2 + Math.floor(rand() * 4)) * LATTICE
    if (x > W - LATTICE) break

    const magnitude = 1 + Math.floor(rand() * 2)
    const next = Math.min(9, Math.max(1, y + (rand() < 0.5 ? -magnitude : magnitude)))
    if (next === y) continue

    points.push({ x, y: y * LATTICE }, { x, y: next * LATTICE })
    vertices.push({ x, y: next * LATTICE })
    y = next
  }

  points.push({ x: W + 8, y: y * LATTICE })
  return { d: roundedPath(points, 10), vertices }
}

export function PosterArt({
  slug,
  label,
  className,
}: {
  slug: string
  /** Overrides the mono watermark. Defaults to the slug, IDE-style. */
  label?: string
  className?: string
}) {
  const rand = makeRng(seedFrom(slug))

  const rows = shuffle(ROWS, rand)
    .slice(0, TRACE_COUNT)
    .sort((a, b) => a - b)
  const traces = rows.map((row) => buildTrace(row, rand))

  // One trace is drawn at full strength so the eye has somewhere to land, and a
  // few junctions get a node marker. Both are seeded, so a given slug always
  // produces the same poster — no hydration mismatch, no churn between builds.
  const primary = Math.floor(rand() * traces.length)
  const junctions = shuffle(
    traces.flatMap((t) => t.vertices),
    rand,
  ).slice(0, 3)

  const cx = 0.22 + rand() * 0.56
  const cy = 0.18 + rand() * 0.44

  // Scoped to the slug rather than useId(): unique by definition, and stable
  // across server and client so the markup can be cached.
  const wash = `poster-${slug}-wash`
  const grid = `poster-${slug}-grid`

  return (
    <svg
      aria-hidden
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="xMidYMid slice"
      className={cn('block size-full', className)}
    >
      <defs>
        <radialGradient id={wash} cx={cx} cy={cy} r={0.85}>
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

      <rect width={W} height={H} fill={`url(#${wash})`} />
      <rect width={W} height={H} fill={`url(#${grid})`} opacity={0.6} />

      {traces.map((trace, i) => (
        <path
          key={rows[i]}
          d={trace.d}
          fill="none"
          stroke="var(--color-line-bright)"
          strokeWidth={i === primary ? 1.25 : 1}
          opacity={i === primary ? 1 : 0.45}
        />
      ))}

      {junctions.map((p) => (
        <rect
          key={`${p.x}-${p.y}`}
          x={p.x - 3}
          y={p.y - 3}
          width={6}
          height={6}
          rx={1.5}
          fill="var(--color-surface-2)"
          stroke="var(--color-line-bright)"
          strokeWidth={1}
        />
      ))}

      <text
        x={14}
        y={H - 13}
        className="font-mono"
        fontSize={9}
        letterSpacing={1.8}
        fill="var(--color-dim)"
      >
        {label ?? slug}
      </text>
    </svg>
  )
}
