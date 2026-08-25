import type { CSSProperties } from 'react'
import { hero, profile } from '@/content/profile'
import { AvailabilityPill } from '@/components/ui/Availability'
import { ArrowDown, ArrowRight, Button } from '@/components/ui/Button'

/**
 * A server component with no client JS at all.
 *
 * The hero holds the LCP element, so its entrance is pure CSS `@keyframes`
 * (`.rise-in` / `.draw-rule` in globals.css) rather than a JS animation. That
 * matters twice: the headline is painted and legible on the first frame instead
 * of waiting for hydration, and the section still animates on a connection where
 * the bundle never arrives.
 *
 * Stagger is `--rise-delay` per element — the CSS form of the delay ladder this
 * used to build in JS.
 */

/** Custom properties are valid inline styles; React's types don't model them. */
const riseDelay = (ms: number) => ({ '--rise-delay': `${ms}ms` }) as CSSProperties

/** The ladder, in ms, following the reading order of the section. */
const DELAY = {
  pill: 0,
  headline: 80,
  lead: 160,
  ctas: 240,
  rule: 450,
  statusBar: 400,
} as const

export function Hero() {
  return (
    <section className="relative isolate flex min-h-svh flex-col justify-center overflow-hidden pt-16">
      {/* Blueprint grid, radially masked so it fades before the edges. */}
      <div aria-hidden className="grid-bg absolute inset-0 -z-20" />

      {/* A single soft accent bloom behind the headline. Low opacity — it should
          register as depth, not as a coloured light. */}
      <div
        aria-hidden
        className="absolute -z-10 left-1/2 top-[38%] h-[36rem] w-[52rem] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-[0.07] blur-[120px]"
        style={{ background: 'radial-gradient(circle, var(--color-accent) 0%, transparent 70%)' }}
      />

      <div className="shell w-full pb-24">
        <div className="rise-in" style={riseDelay(DELAY.pill)}>
          <AvailabilityPill />
        </div>

        <h1 className="rise-in mt-8 max-w-4xl text-display font-medium" style={riseDelay(DELAY.headline)}>
          {hero.headlineLines.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
          <span className="relative inline-block whitespace-nowrap text-accent">
            {hero.headlineAccent}
            {/* Accent rule that draws itself under the key phrase. Its
                transform-origin lives with the animation, in globals.css. */}
            <span
              aria-hidden
              className="draw-rule absolute -bottom-1 left-0 h-[3px] w-full bg-accent/50"
              style={riseDelay(DELAY.rule)}
            />
          </span>
        </h1>

        <p className="rise-in mt-8 max-w-xl text-lead text-muted" style={riseDelay(DELAY.lead)}>
          {hero.lead}
        </p>

        <div
          className="rise-in mt-10 flex flex-wrap items-center gap-3"
          style={riseDelay(DELAY.ctas)}
        >
          <Button href={hero.primaryCta.href} download variant="primary">
            {hero.primaryCta.label}
            <ArrowDown />
          </Button>
          <Button href={hero.secondaryCta.href} variant="secondary">
            {hero.secondaryCta.label}
            <ArrowRight />
          </Button>
        </div>
      </div>

      {/* IDE status bar. The one piece of literal editor furniture on the site —
          enough to place the aesthetic without tipping into costume. */}
      <div
        className="rise-in absolute inset-x-0 bottom-0 border-t border-line bg-surface/40 backdrop-blur-sm"
        style={riseDelay(DELAY.statusBar)}
      >
        <div className="shell flex h-9 items-center justify-between font-mono text-[0.6875rem] text-dim">
          <div className="flex items-center gap-3">
            {hero.statusBar.map((item, i) => (
              <span key={item} className="flex items-center gap-3">
                {i > 0 && (
                  <span aria-hidden className="text-line-bright">
                    /
                  </span>
                )}
                {item}
              </span>
            ))}
          </div>
          <span className="hidden items-center gap-2 sm:flex">
            <span className="text-muted">{profile.role}</span>
            <span aria-hidden className="text-line-bright">
              /
            </span>
            <span aria-hidden>scroll</span>
            <svg viewBox="0 0 16 16" fill="none" aria-hidden className="size-3 animate-bounce">
              <path d="M8 2v12m0 0 4-4M8 14l-4-4" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          </span>
        </div>
      </div>
    </section>
  )
}
