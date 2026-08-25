/**
 * Motion — the JS half, which is deliberately almost nothing.
 *
 * The animations live in `app/globals.css` as `.reveal`, `.reveal-group`,
 * `.rise-in`, `.draw-rule` and `.arch-pulse`. Durations and easing are declared
 * there once, as custom properties, so there is no second copy here to drift.
 *
 * All that is left for JS is the one thing CSS cannot yet do portably: notice
 * that an element has scrolled into view.
 */

/**
 * Reveal slightly before the element is fully on screen, so it is finishing as
 * it arrives rather than starting. Matches the previous Framer viewport margin.
 */
const ROOT_MARGIN = '0px 0px -80px 0px'

let observer: IntersectionObserver | null = null

/** One observer for the whole document, created on first use. */
function sharedObserver(): IntersectionObserver | null {
  if (typeof IntersectionObserver === 'undefined') return null

  observer ??= new IntersectionObserver(
    (entries, self) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        ;(entry.target as HTMLElement).dataset.shown = ''
        // Reveals fire once. Unobserving here is also what keeps the watch
        // list shrinking to nothing as the visitor moves down the page.
        self.unobserve(entry.target)
      }
    },
    { rootMargin: ROOT_MARGIN },
  )

  return observer
}

/**
 * Registers one element for reveal-on-scroll; returns a cleanup function.
 *
 * The element is *not* shown synchronously even when it is already on screen.
 * Setting the final state before the browser has painted the initial one skips
 * the transition, which would make everything above the fold pop rather than
 * rise. The observer's first callback lands after paint, which is exactly the
 * frame the transition needs.
 */
export function observeReveal(el: HTMLElement): () => void {
  const io = sharedObserver()

  if (!io) {
    // No IntersectionObserver — show the element rather than hide it forever.
    el.dataset.shown = ''
    return () => {}
  }

  io.observe(el)
  return () => io.unobserve(el)
}
