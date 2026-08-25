'use client'

import { useEffect, useState } from 'react'

const QUERY = '(prefers-reduced-motion: reduce)'

/**
 * Reads the OS reduced-motion preference.
 *
 * Almost everything on this site respects that preference in CSS, where it costs
 * nothing (see the backstop in globals.css). This hook exists for the one case
 * CSS can't cover: HoverVideo decides whether to *request* a video file at all,
 * which is a network decision rather than a style.
 *
 * Starts `false` so the server render and the first client render agree; the
 * effect corrects it before any hover could fire a request.
 */
export function useReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false)

  useEffect(() => {
    const query = window.matchMedia(QUERY)
    setReduced(query.matches)

    const onChange = (event: MediaQueryListEvent) => setReduced(event.matches)
    query.addEventListener('change', onChange)
    return () => query.removeEventListener('change', onChange)
  }, [])

  return reduced
}
