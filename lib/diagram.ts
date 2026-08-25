/**
 * Geometry for the architecture diagrams.
 *
 * Deliberately hand-rolled rather than pulling in a graph library: react-flow is
 * ~100kB, and importing a dependency for the one component whose whole job is to
 * demonstrate engineering ability rather defeats the point. Nodes declare an
 * explicit col/row, so layout is a multiply and edge routing is deterministic —
 * no force simulation, no layout engine, no layout thrash.
 */

export interface Point {
  x: number
  y: number
}

/** The four fields that make a diagram worth clicking. */
export interface NodeDecision {
  /** The pressure that forced a choice. */
  why: string
  /** What was picked, and what it was picked over. */
  chose: string
  /** What it cost. Every real decision costs something. */
  tradeoff: string
  /** What you'd do differently now. The most valuable field on the site. */
  wouldDo: string
}

export type NodeKind = 'client' | 'edge' | 'service' | 'store' | 'external'

export interface DiagramNode {
  id: string
  label: string
  /** Concrete technology, e.g. "Redis Streams". */
  sub?: string
  col: number
  row: number
  kind?: NodeKind
  decision?: NodeDecision
}

export interface DiagramEdge {
  from: string
  to: string
  /**
   * Keep to ~11 characters. Labels are centred in the gap between columns
   * (68px at 10px mono), and past that they start reaching under the nodes.
   * The halo in ArchitectureDiagram keeps them legible; it can't make room.
   */
  label?: string
  /** Dashed rendering, for eventual/async hops. */
  async?: boolean
}

export interface Architecture {
  /** Plain-language description used as the figure's caption and a11y text. */
  summary: string
  nodes: DiagramNode[]
  edges: DiagramEdge[]
  /** Node ids a single representative request travels through, in order. */
  happyPath: string[]
}

/* ─────────────────────────── Layout constants ─────────────────────────── */

/**
 * Sized so that four columns come to 812px — which fits the diagram column at
 * 1280px viewport width *without* the SVG scaling down. That matters more than
 * it sounds: the node labels live inside the viewBox, so any downscale shrinks
 * real text. Everything here is a legibility budget, not an aesthetic one.
 */
export const NODE_W = 152
export const NODE_H = 72
const GAP_X = 68
const GAP_Y = 44
const CORNER = 12

export const COL_PITCH = NODE_W + GAP_X
export const ROW_PITCH = NODE_H + GAP_Y

export function nodeOrigin(node: DiagramNode): Point {
  return { x: node.col * COL_PITCH, y: node.row * ROW_PITCH }
}

export function nodeCenter(node: DiagramNode): Point {
  const { x, y } = nodeOrigin(node)
  return { x: x + NODE_W / 2, y: y + NODE_H / 2 }
}

/** Tight viewBox around the declared grid, plus room for the stroke. */
export function viewBox(nodes: DiagramNode[]): { width: number; height: number } {
  const maxCol = Math.max(0, ...nodes.map((n) => n.col))
  const maxRow = Math.max(0, ...nodes.map((n) => n.row))
  return {
    width: maxCol * COL_PITCH + NODE_W,
    height: maxRow * ROW_PITCH + NODE_H,
  }
}

/* ─────────────────────────── Edge routing ─────────────────────────── */

/**
 * Turn a polyline into a path with rounded corners. Each interior vertex is cut
 * back along both of its legs and bridged with a quadratic through the original
 * corner, so the radius never exceeds half of the shorter leg and tight turns
 * degrade gracefully instead of overshooting.
 */
export function roundedPath(points: Point[], radius = CORNER): string {
  if (points.length < 2) return ''

  const first = points[0]!
  let d = `M ${first.x} ${first.y}`

  for (let i = 1; i < points.length - 1; i += 1) {
    const prev = points[i - 1]!
    const cur = points[i]!
    const next = points[i + 1]!

    const legIn = Math.hypot(cur.x - prev.x, cur.y - prev.y)
    const legOut = Math.hypot(next.x - cur.x, next.y - cur.y)
    const r = Math.min(radius, legIn / 2, legOut / 2)
    if (r <= 0.5) {
      d += ` L ${cur.x} ${cur.y}`
      continue
    }

    // Unit vectors pointing away from the corner, toward each neighbour.
    const inX = (prev.x - cur.x) / legIn
    const inY = (prev.y - cur.y) / legIn
    const outX = (next.x - cur.x) / legOut
    const outY = (next.y - cur.y) / legOut

    d += ` L ${cur.x + inX * r} ${cur.y + inY * r}`
    d += ` Q ${cur.x} ${cur.y} ${cur.x + outX * r} ${cur.y + outY * r}`
  }

  const last = points[points.length - 1]!
  d += ` L ${last.x} ${last.y}`
  return d
}

/**
 * Orthogonal route between two nodes. Three cases, in order of preference:
 *   same row      → straight across
 *   same column   → straight down (or up)
 *   otherwise     → Z-route, turning at the horizontal midpoint of the gap
 * Endpoints sit on node edges rather than centres so the arrowhead lands on the
 * border instead of under the label.
 */
export function edgePoints(from: DiagramNode, to: DiagramNode): Point[] {
  const a = nodeOrigin(from)
  const b = nodeOrigin(to)
  const aMidY = a.y + NODE_H / 2
  const bMidY = b.y + NODE_H / 2
  const aMidX = a.x + NODE_W / 2
  const bMidX = b.x + NODE_W / 2

  if (from.row === to.row) {
    const forward = to.col > from.col
    return [
      { x: forward ? a.x + NODE_W : a.x, y: aMidY },
      { x: forward ? b.x : b.x + NODE_W, y: bMidY },
    ]
  }

  if (from.col === to.col) {
    const down = to.row > from.row
    return [
      { x: aMidX, y: down ? a.y + NODE_H : a.y },
      { x: bMidX, y: down ? b.y : b.y + NODE_H },
    ]
  }

  const forward = to.col > from.col
  const exitX = forward ? a.x + NODE_W : a.x
  const entryX = forward ? b.x : b.x + NODE_W
  const turnX = (exitX + entryX) / 2

  return [
    { x: exitX, y: aMidY },
    { x: turnX, y: aMidY },
    { x: turnX, y: bMidY },
    { x: entryX, y: bMidY },
  ]
}

export function edgePath(from: DiagramNode, to: DiagramNode): string {
  return roundedPath(edgePoints(from, to))
}

/** Midpoint of a route, for placing the edge label. */
export function edgeLabelAnchor(from: DiagramNode, to: DiagramNode): Point {
  const pts = edgePoints(from, to)
  if (pts.length === 2) {
    const [p, q] = [pts[0]!, pts[1]!]
    return { x: (p.x + q.x) / 2, y: (p.y + q.y) / 2 - 8 }
  }
  // Z-route: label the vertical leg, which is the visually quietest segment.
  const p = pts[1]!
  const q = pts[2]!
  return { x: p.x, y: (p.y + q.y) / 2 }
}

/**
 * One continuous polyline through the happy-path nodes, used by the travelling
 * request pulse. Consecutive duplicate points are dropped so the animation
 * doesn't stall where one hop ends exactly where the next begins.
 */
export function happyPathPolyline(
  nodes: DiagramNode[],
  happyPath: string[],
): string {
  const byId = new Map(nodes.map((n) => [n.id, n]))
  const points: Point[] = []

  for (let i = 0; i < happyPath.length - 1; i += 1) {
    const from = byId.get(happyPath[i]!)
    const to = byId.get(happyPath[i + 1]!)
    if (!from || !to) continue

    for (const p of edgePoints(from, to)) {
      const prev = points[points.length - 1]
      if (prev && Math.abs(prev.x - p.x) < 0.5 && Math.abs(prev.y - p.y) < 0.5) continue
      points.push(p)
    }
  }

  return roundedPath(points)
}

/** Node ids that carry a decision panel, in reading order. */
export function decisionNodes(nodes: DiagramNode[]): DiagramNode[] {
  return nodes.filter((n) => n.decision !== undefined)
}

/* ─────────────────────────── Validation ─────────────────────────── */

/**
 * Structural and typographic invariants for an architecture, checked once when
 * the registry module is first imported on the server. That happens during
 * `next build`, so a bad diagram is a build failure with a precise message
 * rather than something that renders subtly wrong in production. Zero cost on
 * the client — this never crosses the server boundary.
 *
 * The character budgets are crude on purpose. Measuring text properly needs a
 * layout engine; counting characters against a known column width catches the
 * overflows that actually happen and costs nothing.
 */
const MAX_LABEL_CHARS = 19 // 13px Inter in a 128px content box
const MAX_SUB_CHARS = 20 // 10px mono in the same box
const MAX_EDGE_LABEL_CHARS = 11 // centred in a 68px column gap

export function assertArchitecture(slug: string, arch: Architecture): void {
  const problems: string[] = []
  const at = (m: string) => problems.push(m)

  const ids = new Set<string>()
  const cells = new Map<string, string>()

  for (const node of arch.nodes) {
    if (ids.has(node.id)) at(`duplicate node id "${node.id}"`)
    ids.add(node.id)

    const cell = `${node.col},${node.row}`
    const occupant = cells.get(cell)
    if (occupant) at(`nodes "${occupant}" and "${node.id}" both sit at col ${node.col}, row ${node.row}`)
    cells.set(cell, node.id)

    if (node.label.length > MAX_LABEL_CHARS) {
      at(`node "${node.id}" label is ${node.label.length} chars, over the ${MAX_LABEL_CHARS} that fit`)
    }
    if (node.sub && node.sub.length > MAX_SUB_CHARS) {
      at(`node "${node.id}" sub is ${node.sub.length} chars, over the ${MAX_SUB_CHARS} that fit`)
    }
  }

  const declared = new Set<string>()
  for (const edge of arch.edges) {
    if (!ids.has(edge.from)) at(`edge references unknown node "${edge.from}"`)
    if (!ids.has(edge.to)) at(`edge references unknown node "${edge.to}"`)
    declared.add(`${edge.from}->${edge.to}`)

    if (edge.label && edge.label.length > MAX_EDGE_LABEL_CHARS) {
      at(
        `edge "${edge.from}->${edge.to}" label is ${edge.label.length} chars, ` +
          `over the ${MAX_EDGE_LABEL_CHARS} that fit in a column gap`,
      )
    }
  }

  for (const id of arch.happyPath) {
    if (!ids.has(id)) at(`happyPath references unknown node "${id}"`)
  }

  // The pulse follows happyPath by re-deriving each hop's route. A hop with no
  // matching edge draws a line nothing else on the diagram explains.
  for (let i = 0; i < arch.happyPath.length - 1; i += 1) {
    const hop = `${arch.happyPath[i]}->${arch.happyPath[i + 1]}`
    if (!declared.has(hop)) at(`happyPath hop ${hop} has no matching edge`)
  }

  if (problems.length > 0) {
    throw new Error(
      `Invalid architecture "${slug}":\n` + problems.map((p) => `  · ${p}`).join('\n'),
    )
  }
}
