'use client'

import { useEffect, useState, type ComponentPropsWithoutRef } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { profile } from '@/content/profile'
import { cn } from '@/lib/cn'
import { ArrowDown } from '@/components/ui/Button'
import { AvailabilityDot } from '@/components/ui/Availability'

const SECTIONS = [
  { id: 'work', label: 'Work' },
  { id: 'approach', label: 'Approach' },
  { id: 'stack', label: 'Stack' },
  { id: 'experience', label: 'Experience' },
  { id: 'about', label: 'About' },
] as const

/**
 * A nav link to a home-page section, from anywhere on the site.
 *
 * The distinction matters because these sections only exist in one document. On
 * `/` a bare `#id` keeps the browser in charge, which is what gets the smooth
 * scroll from `scroll-behavior` — routing through `next/link` for a same-page
 * hash would hand the scroll to the router instead. From a case study the target
 * isn't in the DOM at all, so the link has to go home first; `next/link` does
 * that as a client navigation and Next resolves the hash on arrival.
 */
function SectionLink({
  id,
  onHome,
  ...props
}: { id: string; onHome: boolean } & Omit<ComponentPropsWithoutRef<'a'>, 'href'>) {
  return onHome ? <a href={`#${id}`} {...props} /> : <Link href={`/#${id}`} {...props} />
}

export function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState<string>('')
  const [open, setOpen] = useState(false)
  const onHome = usePathname() === '/'

  // Backdrop blur only after the hero starts leaving. A nav that's opaque from
  // the first pixel eats into the headline's breathing room.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Scroll-spy. The asymmetric rootMargin makes "active" mean "nearest the
  // middle of the viewport", which matches where a reader's attention is. Only
  // the home page has these sections; off it there's nothing to observe, and the
  // empty active state is correct — no nav item should look current.
  useEffect(() => {
    if (!onHome) {
      setActive('')
      return
    }

    const targets = SECTIONS.map((s) => document.getElementById(s.id)).filter(
      (el): el is HTMLElement => el !== null,
    )
    if (targets.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id)
        }
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )

    targets.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [onHome])

  // Escape closes the mobile sheet, and body scroll locks while it's open.
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('keydown', onKey)
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = previous
    }
  }, [open])

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-300 ease-[var(--ease-out-expo)]',
        scrolled ? 'border-b border-line bg-canvas/80 backdrop-blur-xl' : 'border-b border-transparent',
      )}
    >
      <nav aria-label="Primary" className="shell flex h-16 items-center justify-between gap-3 lg:gap-4">
        {/* Wordmark */}
        <Link
          href="/"
          className="group flex items-center gap-2.5 font-mono text-sm text-ink transition-colors hover:text-accent"
        >
          <AvailabilityDot />
          <span className="font-medium tracking-tight">{profile.shortName}</span>
        </Link>

        {/* Desktop links. Five uppercase mono labels plus the wordmark and the
            résumé button is a genuinely tight fit at exactly 768px — measured at
            15px of slack with the default padding, which a fallback metric before
            the webfont swaps could eat. Padding and gaps tighten at md and relax
            at lg, which buys ~45px without hiding anything on tablet. */}
        <ul className="hidden items-center gap-0.5 md:flex lg:gap-1">
          {SECTIONS.map((section) => (
            <li key={section.id}>
              <SectionLink
                id={section.id}
                onHome={onHome}
                aria-current={active === section.id ? 'true' : undefined}
                className={cn(
                  'relative rounded-sm px-2 py-2 font-mono text-xs uppercase tracking-widest transition-colors duration-200 lg:px-3',
                  active === section.id ? 'text-accent' : 'text-muted hover:text-ink',
                )}
              >
                {section.label}
              </SectionLink>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          {/* The résumé CTA is never hidden behind the hamburger — it is the
              single most important action on the site. */}
          <a
            href={profile.resumeUrl}
            download=""
            className="group inline-flex items-center gap-2 rounded-sm border border-line bg-surface/60 px-3.5 py-2 font-mono text-xs uppercase tracking-widest text-ink transition-all duration-200 hover:border-accent hover:text-accent"
          >
            Résumé
            <ArrowDown className="size-3.5" />
          </a>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="flex size-9 items-center justify-center rounded-sm border border-line text-muted transition-colors hover:text-ink md:hidden"
          >
            <svg viewBox="0 0 16 16" fill="none" className="size-4" aria-hidden>
              {open ? (
                <path d="M3.5 3.5l9 9m0-9l-9 9" stroke="currentColor" strokeWidth="1.5" />
              ) : (
                <path d="M2 5h12M2 11h12" stroke="currentColor" strokeWidth="1.5" />
              )}
            </svg>
          </button>
        </div>
      </nav>

      {/* Mobile sheet */}
      <div
        id="mobile-nav"
        hidden={!open}
        className="border-t border-line bg-canvas/95 backdrop-blur-xl md:hidden"
      >
        <ul className="shell flex flex-col py-4">
          {SECTIONS.map((section) => (
            <li key={section.id}>
              <SectionLink
                id={section.id}
                onHome={onHome}
                onClick={() => setOpen(false)}
                aria-current={active === section.id ? 'true' : undefined}
                className={cn(
                  'flex items-center justify-between border-b border-line py-4 font-mono text-sm uppercase tracking-widest transition-colors',
                  active === section.id ? 'text-accent' : 'text-muted',
                )}
              >
                {section.label}
                <span aria-hidden className="text-line-bright">
                  /
                </span>
              </SectionLink>
            </li>
          ))}
        </ul>
      </div>
    </header>
  )
}
