import type { DiagramNode } from '@/lib/diagram'
import { cn } from '@/lib/cn'

/**
 * The four fields, in the order they actually get asked about in an interview.
 * `wouldDo` is styled as the emphasis: an engineer who can name what they'd
 * change is the signal this whole section exists to send.
 */
const FIELDS = [
  { key: 'why', label: 'The pressure' },
  { key: 'chose', label: 'What I chose' },
  { key: 'tradeoff', label: 'What it cost' },
  { key: 'wouldDo', label: "What I'd do now" },
] as const

export function DecisionPanel({
  node,
  className,
  inline = false,
}: {
  node: DiagramNode | null
  className?: string
  /**
   * Embedded in the mobile accordion, where the <summary> already names the
   * node and each panel belongs to exactly one node. Drops the duplicate
   * heading, and drops the live region — nothing in here ever changes, and
   * five idle live regions on one page is noise for a screen reader.
   */
  inline?: boolean
}) {
  const live = inline ? undefined : 'polite'

  return (
    <div
      // Announced to screen readers when the selection changes, so keyboard
      // users get the panel contents without having to go hunting for it.
      aria-live={live}
      aria-atomic={inline ? undefined : true}
      className={cn(
        'rounded-sm border border-line bg-surface/50 p-5 transition-colors duration-300 sm:p-6',
        // Reserve the tallest panel's height so switching nodes never reflows
        // the page under the cursor. Only on the standalone panel — the mobile
        // accordion should collapse to its content.
        inline ? undefined : 'sm:min-h-[22rem]',
        className,
      )}
    >
      {!node || !node.decision ? (
        <div className="flex h-full min-h-52 flex-col justify-center gap-3 text-center">
          <p className="font-mono text-label uppercase text-dim">Select a node</p>
          <p className="mx-auto max-w-xs text-sm leading-relaxed text-muted">
            Pick any highlighted box to see what forced the decision, what it cost, and what I&rsquo;d
            change now.
          </p>
        </div>
      ) : (
        <div>
          {!inline && (
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 border-b border-line pb-4">
              <h3 className="text-h3 font-medium tracking-tight text-ink">{node.label}</h3>
              {node.sub && <span className="font-mono text-xs text-accent">{node.sub}</span>}
            </div>
          )}

          <dl
            className={cn(
              'space-y-5',
              inline
                ? 'mt-0'
                // Two columns once there is room: four fields stacked in one
                // column is a long scroll for something meant to be scanned.
                : 'mt-5 sm:grid sm:grid-cols-2 sm:gap-x-8 sm:gap-y-6 sm:space-y-0',
            )}
          >
            {FIELDS.map((field) => {
              const value = node.decision![field.key]
              const isEmphasis = field.key === 'wouldDo'

              return (
                <div key={field.key}>
                  <dt
                    className={cn(
                      'font-mono text-label uppercase',
                      isEmphasis ? 'text-accent' : 'text-dim',
                    )}
                  >
                    {field.label}
                  </dt>
                  <dd
                    className={cn(
                      'mt-1.5 text-sm leading-relaxed',
                      isEmphasis
                        ? 'border-l-2 border-accent/40 pl-3 text-ink'
                        : 'text-muted',
                    )}
                  >
                    {value}
                  </dd>
                </div>
              )
            })}
          </dl>
        </div>
      )}
    </div>
  )
}
