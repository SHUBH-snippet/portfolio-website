import { cn } from '@/lib/cn'
import type { ReactNode } from 'react'

/**
 * Mono numbered eyebrow: 01 ──── SELECTED WORK
 *
 * The number + rule does structural work: it tells a scanning reader how far
 * through the page they are without them having to think about it. Both are
 * decorative — hidden from assistive tech, where an ordinal and a rule are
 * noise before the actual section name.
 *
 * `as` exists for the one section (About) whose design leads with prose instead
 * of a display headline. There the eyebrow really is the heading, so it should
 * be one: heading level is semantics, not type size, and a nav target with no
 * heading is a dead end for anyone navigating by landmark or heading.
 */
export function SectionLabel({
  index,
  children,
  as: Tag = 'div',
  className,
}: {
  index: string
  children: ReactNode
  as?: 'div' | 'h2'
  className?: string
}) {
  return (
    <Tag className={cn('flex items-center gap-3 font-mono text-label uppercase', className)}>
      <span aria-hidden className="text-accent tnum">
        {index}
      </span>
      <span aria-hidden className="h-px w-8 bg-line-bright sm:w-12" />
      <span className="text-dim">{children}</span>
    </Tag>
  )
}
