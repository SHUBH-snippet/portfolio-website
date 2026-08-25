'use client'

import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from '@/lib/useReducedMotion'
import { cn } from '@/lib/cn'
import type { ReactNode } from 'react'

/** Dwell before the file is requested, so a mouse crossing the grid loads nothing. */
const INTENT_MS = 120

interface HoverVideoProps {
  /** Path under /public. May not exist yet — that case is handled, not guarded against. */
  src: string
  /** Driven by the parent card's pointer state. */
  active: boolean
  /** The poster underneath. A server-rendered <PosterArt>, passed down as markup. */
  children: ReactNode
  className?: string
}

/**
 * Crossfades a muted loop over the poster while the card is hovered.
 *
 * Three behaviours worth naming, because they are the difference between this
 * feeling designed and feeling broken:
 *
 *  · **Nothing is requested until hover intent.** The <video> is not even in the
 *    DOM until the pointer has rested for 120ms, so a first paint on a slow
 *    connection costs zero bytes here and sweeping the grid costs zero requests.
 *  · **A missing file is a non-event.** No recordings exist yet. The first error
 *    latches `failed`, the element unmounts, and the poster simply stays — no
 *    broken-media icon, no retry loop, no console noise on every hover.
 *  · **Reduced motion means never loading it at all**, rather than loading a
 *    video and then holding it still.
 */
export function HoverVideo({ src, active, children, className }: HoverVideoProps) {
  const reduced = useReducedMotion()
  const ref = useRef<HTMLVideoElement>(null)

  // `armed` latches: once the visitor has shown intent, the element stays
  // mounted so a second hover resumes instantly instead of re-fetching.
  const [armed, setArmed] = useState(false)
  const [ready, setReady] = useState(false)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    if (!active || armed || failed || reduced) return
    const timer = setTimeout(() => setArmed(true), INTENT_MS)
    return () => clearTimeout(timer)
  }, [active, armed, failed, reduced])

  useEffect(() => {
    const video = ref.current
    if (!video || !armed || failed) return

    if (active) {
      // Rejects when the element is torn down mid-play, or when the file is
      // missing. Neither is actionable here — the error event owns that.
      void video.play().catch(() => {})
    } else {
      video.pause()
    }
  }, [active, armed, failed])

  const showVideo = armed && !failed && !reduced

  return (
    <div className={cn('relative overflow-hidden', className)}>
      {children}

      {showVideo && (
        <video
          ref={ref}
          src={src}
          muted
          loop
          playsInline
          preload="none"
          // Decorative: it repeats what the card already says in text, and an
          // uncontrolled media element in the a11y tree is worse than nothing.
          aria-hidden
          tabIndex={-1}
          onLoadedData={() => setReady(true)}
          onError={() => setFailed(true)}
          className={cn(
            'absolute inset-0 size-full object-cover transition-opacity duration-500 ease-[var(--ease-out-expo)]',
            ready && active ? 'opacity-100' : 'opacity-0',
          )}
        />
      )}
    </div>
  )
}
