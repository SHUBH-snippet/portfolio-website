'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import {
  decisionNodes,
  edgeLabelAnchor,
  edgePath,
  happyPathPolyline,
  nodeOrigin,
  NODE_H,
  NODE_W,
  viewBox,
  type Architecture,
  type DiagramNode,
} from '@/lib/diagram'
import { DecisionPanel } from './DecisionPanel'
import { cn } from '@/lib/cn'
import { observeReveal } from '@/lib/motion'

/** Node kinds that need to read differently at a glance. Stores get a spine on
 *  the left edge, externals a dashed border — enough to signal "not mine". */
const kindStyles: Record<string, string> = {
  store: 'bg-surface-2 border-l-2 border-l-dim',
  external: 'border-dashed',
}

export function ArchitectureDiagram({
  architecture,
  className,
  idPrefix = 'arch',
}: {
  architecture: Architecture
  className?: string
  /** Namespaces SVG marker ids so two diagrams can coexist on one page. */
  idPrefix?: string
}) {
  const { nodes, edges, happyPath, summary } = architecture

  const clickable = useMemo(() => decisionNodes(nodes), [nodes])
  const byId = useMemo(() => new Map(nodes.map((n) => [n.id, n])), [nodes])
  const vb = useMemo(() => viewBox(nodes), [nodes])
  const pulsePath = useMemo(() => happyPathPolyline(nodes, happyPath), [nodes, happyPath])

  // Pre-selected rather than empty: most visitors never click anything, so the
  // payoff has to be on screen already. Clicking is the bonus, not the price.
  const [selectedId, setSelectedId] = useState<string | null>(clickable[0]?.id ?? null)
  // Bumping this remounts the pulse path, replaying the animation on hover so
  // the effect is repeatable on demand without looping forever.
  const [replayKey, setReplayKey] = useState(0)

  const buttons = useRef(new Map<string, HTMLButtonElement>())
  const selected = selectedId ? byId.get(selectedId) ?? null : null

  // The pulse is CSS, held paused until this container scrolls into view. The
  // diagram registers itself rather than relying on an ancestor <Reveal>, so it
  // animates correctly wherever it is dropped — home page or case study.
  const frame = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = frame.current
    if (!el) return
    return observeReveal(el)
  }, [])

  const arrowId = `${idPrefix}-arrow`
  const arrowAccentId = `${idPrefix}-arrow-accent`

  /**
   * Arrow keys walk the decision nodes in declaration order; Home and End jump
   * to the ends. Both pairs are what a keyboard user tries on any grouped set of
   * controls, and on a diagram whose nodes are laid out on a grid, Up/Down
   * reading as prev/next is less surprising than trying to map them
   * geometrically — the happy path is the order that matters, not the geometry.
   */
  const handleKeyDown = (event: React.KeyboardEvent) => {
    const forward = event.key === 'ArrowRight' || event.key === 'ArrowDown'
    const back = event.key === 'ArrowLeft' || event.key === 'ArrowUp'
    const first = event.key === 'Home'
    const last = event.key === 'End'
    if (!forward && !back && !first && !last) return
    if (clickable.length === 0) return

    event.preventDefault()

    // Read the current position from focus, not from state. Focus *is* the
    // keyboard cursor, and it updates synchronously — whereas two keydowns
    // landing in one React batch would both see the same stale `selectedId`
    // and advance a single step between them. Key repeat does exactly that.
    const focused = clickable.findIndex((n) => buttons.current.get(n.id) === document.activeElement)
    const current = focused !== -1 ? focused : clickable.findIndex((n) => n.id === selectedId)

    const next = first
      ? clickable[0]
      : last
        ? clickable[clickable.length - 1]
        : clickable[(current + (forward ? 1 : -1) + clickable.length) % clickable.length]
    if (!next) return

    setSelectedId(next.id)
    buttons.current.get(next.id)?.focus()
  }

  const isOnHappyPath = (from: string, to: string) => {
    const i = happyPath.indexOf(from)
    return i !== -1 && happyPath[i + 1] === to
  }

  return (
    <figure className={cn('m-0', className)}>
      {/* Diagram above, decision panel below — not side by side. The panel
          holds four fields of real prose, which in a 288px sidebar became a
          ~800px column next to a 340px diagram. Full width lets the fields sit
          in two readable columns, and keeps both halves in one viewport. */}
      <div>
        {/* ── Desktop: the diagram ─────────────────────────────────── */}
        <div
          ref={frame}
          className="hidden overflow-x-auto rounded-sm border border-line bg-canvas/40 p-4 md:block"
          // Replays the pulse on demand. Under reduced motion `.arch-pulse` is
          // display:none, so a remount is a no-op rather than a special case.
          onMouseEnter={() => setReplayKey((k) => k + 1)}
          onKeyDown={handleKeyDown}
        >
          <svg
            viewBox={`0 0 ${vb.width} ${vb.height}`}
            className="mx-auto h-auto w-full"
            // Never below natural size (text inside the viewBox would shrink
            // with it) and never much above (14px labels are plenty).
            style={{ minWidth: vb.width, maxWidth: Math.round(vb.width * 1.1) }}
            role="group"
            aria-label="System architecture. Use arrow keys to move between decision points."
          >
            <defs>
              <marker
                id={arrowId}
                viewBox="0 0 8 8"
                refX="7"
                refY="4"
                markerWidth="7"
                markerHeight="7"
                orient="auto-start-reverse"
              >
                <path d="M0 1 L7 4 L0 7 z" fill="var(--color-line-bright)" />
              </marker>
              <marker
                id={arrowAccentId}
                viewBox="0 0 8 8"
                refX="7"
                refY="4"
                markerWidth="7"
                markerHeight="7"
                orient="auto-start-reverse"
              >
                <path d="M0 1 L7 4 L0 7 z" fill="var(--color-accent)" />
              </marker>
            </defs>

            {/* Edges */}
            <g>
              {edges.map((edge) => {
                const from = byId.get(edge.from)
                const to = byId.get(edge.to)
                if (!from || !to) return null

                const hot = isOnHappyPath(edge.from, edge.to)
                const anchor = edgeLabelAnchor(from, to)

                return (
                  <g key={`${edge.from}->${edge.to}`}>
                    <path
                      d={edgePath(from, to)}
                      fill="none"
                      stroke={hot ? 'var(--color-accent)' : 'var(--color-line-bright)'}
                      strokeOpacity={hot ? 0.45 : 1}
                      strokeWidth={1.5}
                      strokeDasharray={edge.async ? '5 4' : undefined}
                      markerEnd={`url(#${hot ? arrowAccentId : arrowId})`}
                    />
                    {edge.label && (
                      <text
                        x={anchor.x}
                        y={anchor.y}
                        textAnchor="middle"
                        className="fill-dim font-mono"
                        // Halo: paint a canvas-coloured stroke *under* the fill
                        // so a label stays readable where it crosses a line or
                        // sits close to a node. Cheaper and more robust than
                        // hand-tuning every label to fit its gap.
                        stroke="var(--color-canvas)"
                        strokeWidth={3}
                        strokeLinejoin="round"
                        paintOrder="stroke"
                        style={{ fontSize: 10 }}
                      >
                        {edge.label}
                      </text>
                    )}
                  </g>
                )
              })}
            </g>

            {/* The request pulse: a short dash travelling the happy path. The
                animation, its easing and its reduced-motion behaviour all live
                in `.arch-pulse` (globals.css) — it stays paused until the
                container below is marked in-view, and remounting via replayKey
                restarts it from zero. */}
            {pulsePath && (
              <path
                key={replayKey}
                className="arch-pulse"
                d={pulsePath}
                fill="none"
                stroke="var(--color-accent)"
                strokeWidth={2.5}
                strokeLinecap="round"
                pathLength={1}
                strokeDasharray="0.07 1"
              />
            )}

            {/* Nodes. foreignObject keeps them real HTML buttons — focusable and
                announced — while still scaling with the viewBox. */}
            {nodes.map((node) => {
              const { x, y } = nodeOrigin(node)
              const interactive = node.decision !== undefined
              const isSelected = node.id === selectedId

              const shell = cn(
                'flex size-full flex-col justify-center gap-1 rounded-sm border px-3 text-left transition-all duration-200',
                node.kind ? kindStyles[node.kind] : undefined,
                node.kind === 'store' ? '' : 'bg-surface',
                isSelected
                  ? 'border-accent bg-surface-2 shadow-[0_0_0_3px_color-mix(in_srgb,var(--color-accent)_15%,transparent)]'
                  : 'border-line',
                interactive && !isSelected ? 'hover:border-line-bright hover:bg-surface-2' : '',
              )

              return (
                <foreignObject key={node.id} x={x} y={y} width={NODE_W} height={NODE_H}>
                  {interactive ? (
                    <button
                      type="button"
                      ref={(el) => {
                        if (el) buttons.current.set(node.id, el)
                        else buttons.current.delete(node.id)
                      }}
                      onClick={() => setSelectedId(node.id)}
                      aria-pressed={isSelected}
                      className={cn(shell, 'relative cursor-pointer')}
                    >
                      <NodeBody node={node} />
                      {/* Affordance: signals there is something behind this box. */}
                      <span
                        aria-hidden
                        className={cn(
                          'absolute right-2.5 top-2.5 size-1.5 rounded-full transition-colors',
                          isSelected ? 'bg-accent' : 'bg-line-bright',
                        )}
                      />
                    </button>
                  ) : (
                    <div className={shell}>
                      <NodeBody node={node} />
                    </div>
                  )}
                </foreignObject>
              )
            })}
          </svg>
        </div>

        {/* ── Mobile: the same content as a stack ──────────────────── */}
        <ol className="space-y-2 md:hidden">
          {nodes.map((node, i) => (
            <li key={node.id}>
              {node.decision ? (
                <details className="group rounded-sm border border-line bg-surface">
                  <summary className="flex cursor-pointer list-none items-center gap-3 p-3.5">
                    <span className="font-mono text-label text-dim tnum">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span className="flex-1">
                      <span className="block text-sm font-medium text-ink">{node.label}</span>
                      {node.sub && (
                        <span className="mt-0.5 block font-mono text-[0.625rem] text-dim">
                          {node.sub}
                        </span>
                      )}
                    </span>
                    <svg
                      viewBox="0 0 16 16"
                      fill="none"
                      aria-hidden
                      className="size-4 shrink-0 text-accent transition-transform group-open:rotate-45"
                    >
                      <path d="M8 3v10M3 8h10" stroke="currentColor" strokeWidth="1.5" />
                    </svg>
                  </summary>
                  <div className="border-t border-line p-1">
                    <DecisionPanel node={node} inline className="border-0 bg-transparent" />
                  </div>
                </details>
              ) : (
                <div className="flex items-center gap-3 rounded-sm border border-line bg-surface/50 p-3.5">
                  <span className="font-mono text-label text-dim tnum">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span>
                    <span className="block text-sm font-medium text-ink">{node.label}</span>
                    {node.sub && (
                      <span className="mt-0.5 block font-mono text-[0.625rem] text-dim">
                        {node.sub}
                      </span>
                    )}
                  </span>
                </div>
              )}
            </li>
          ))}
        </ol>

        {/* ── Decision panel (desktop only; mobile inlines it above) ─ */}
        <DecisionPanel node={selected} className="mt-4 hidden md:block" />
      </div>

      <figcaption className="mt-4 text-sm leading-relaxed text-dim">{summary}</figcaption>
    </figure>
  )
}

function NodeBody({ node }: { node: DiagramNode }) {
  return (
    <>
      <span className="text-[13px] font-medium leading-tight text-ink">{node.label}</span>
      {node.sub && (
        <span className="font-mono text-[10px] leading-tight text-dim">{node.sub}</span>
      )}
    </>
  )
}
