'use client'

import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react'
import { observeReveal } from '@/lib/motion'
import { cn } from '@/lib/cn'

/**
 * Scroll reveals. The animation is CSS (`.reveal` in globals.css); these
 * components only mark elements and let the shared observer flip
 * `data-shown` when they arrive.
 *
 * The hidden state is gated on `[data-js]`, set by an inline script in
 * app/layout.tsx before first paint. So if scripting is off or the bundle fails,
 * `.reveal` never hides anything and the page reads normally — the previous
 * implementation server-rendered `opacity:0` and needed a JS library to undo it,
 * which put the LCP element behind hydration.
 *
 * `children` is untouched, so a server component passed in stays server-rendered
 * — the client boundary is the wrapper only.
 */

/** Custom properties are valid inline styles; React's types don't know that. */
type RevealStyle = CSSProperties & Record<`--${string}`, string>

function useRevealRef<T extends HTMLElement>() {
  const ref = useRef<T>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    return observeReveal(el)
  }, [])

  return ref
}

interface RevealProps {
  children: ReactNode
  className?: string
  /** Seconds to wait after this element arrives before it starts. */
  delay?: number
}

/** Single element that rises and fades in once, when scrolled into view. */
export function Reveal({ children, className, delay = 0 }: RevealProps) {
  const ref = useRevealRef<HTMLDivElement>()

  const style: RevealStyle | undefined = delay
    ? { '--reveal-delay': `${Math.round(delay * 1000)}ms` }
    : undefined

  return (
    <div ref={ref} className={cn('reveal', className)} style={style}>
      {children}
    </div>
  )
}

/**
 * Wraps a group whose children arrive in sequence.
 *
 * The group is the observed element, not its children: one observer entry per
 * grid rather than one per card. Children offset themselves by `:nth-child`
 * index in CSS, so this works for any number of them without threading an
 * index through. Children must be <RevealItem> (or carry `.reveal`).
 */
export function RevealGroup({
  children,
  className,
  delayChildren = 0,
}: {
  children: ReactNode
  className?: string
  /** Seconds before the first child starts. */
  delayChildren?: number
}) {
  const ref = useRevealRef<HTMLDivElement>()

  const style: RevealStyle | undefined = delayChildren
    ? { '--reveal-group-delay': `${Math.round(delayChildren * 1000)}ms` }
    : undefined

  return (
    <div ref={ref} className={cn('reveal-group', className)} style={style}>
      {children}
    </div>
  )
}

/**
 * Child of <RevealGroup>. Carries no observer of its own — the group's
 * `data-shown` drives it, and its stagger delay comes from its position.
 */
export function RevealItem({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn('reveal', className)}>{children}</div>
}
