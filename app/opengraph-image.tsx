import { ImageResponse } from 'next/og'
import { profile, hero, proofPoint } from '@/content/profile'
import { OG_SIZE, OG_CONTENT_TYPE, ogColors as c, loadOgFonts, displayHost } from '@/lib/og'

/**
 * The share card for the home page — what appears when the site URL is pasted
 * into Slack, LinkedIn or a DM. Which is to say: for a lot of people this image
 * is the first, and occasionally the only, thing they see.
 *
 * So it carries the same three facts the hero leads with — who, what, and
 * whether they're available — rather than a decorative wordmark. Everything is
 * read from `content/profile.ts`, so the card can't disagree with the page.
 *
 * ─── Satori constraints worth knowing before editing ─────────────────────────
 *   · Flexbox only. No CSS grid, no floats.
 *   · Every element with more than one child needs an explicit `display: flex`.
 *   · No `var(--token)` — custom properties don't resolve. Hex only, via `c`.
 *   · No `gap` shorthand oddities, no `background-clip: text`, no filters.
 * Sizes are in px against a fixed 1200×630 canvas, so nothing is responsive and
 * nothing needs to be.
 */

export const size = OG_SIZE
export const contentType = OG_CONTENT_TYPE
export const alt = `${profile.name} — ${profile.role}`

export default async function Image() {
  const fonts = await loadOgFonts()

  // Built as whole strings rather than interpolated inline. In JSX,
  // `{a} · {b}` is three children, and Satori rejects any element with more
  // than one child unless it is explicitly `display: flex` — so the readable
  // spelling is also the one that throws at build time.
  const availability = profile.available ? 'Open to full-time roles' : 'Not currently looking'

  // By id, not by index. Reading `proofPoints[2]` here meant that reordering the
  // proof strip moved a different fact into the footer — which is how this card
  // ended up printing a bare "4" where the stack line belongs. An id can't drift.
  const degree = proofPoint('degree')
  const credential = degree ? `${profile.role} · ${degree.value} ${degree.label}` : profile.role
  const coreStack = proofPoint('stack')?.value ?? ''

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          backgroundColor: c.canvas,
          // The site's `.grid-bg` texture, rebuilt as a gradient pair because
          // Satori has no `background-image: url()` for a CSS-drawn grid. Low
          // contrast on purpose: at thumbnail size a visible grid reads as noise.
          backgroundImage: `linear-gradient(${c.line} 1px, transparent 1px), linear-gradient(90deg, ${c.line} 1px, transparent 1px)`,
          backgroundSize: '48px 48px',
          padding: '64px 72px',
          fontFamily: 'Inter',
          color: c.ink,
        }}
      >
        {/* ── Eyebrow: availability, stated first because it's the one fact
               that decides whether the rest matters to a recruiter today. ── */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <div
            style={{
              width: 12,
              height: 12,
              borderRadius: 6,
              backgroundColor: profile.available ? c.accent : c.dim,
            }}
          />
          <div
            style={{
              fontFamily: 'JetBrains Mono',
              fontSize: 22,
              letterSpacing: 2,
              textTransform: 'uppercase',
              color: profile.available ? c.accent : c.muted,
            }}
          >
            {availability}
          </div>
          <div style={{ fontFamily: 'JetBrains Mono', fontSize: 22, color: c.dim }}>
            {`· ${profile.location}`}
          </div>
        </div>

        {/* ── The middle: name, then the positioning line. `headlineAccent` is
               reused rather than re-written so the card and the hero can never
               drift apart. ── */}
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontSize: 92, fontWeight: 600, letterSpacing: -3, lineHeight: 1.05 }}>
            {profile.name}
          </div>

          {/* flex-start with an explicit line height, not `center`: `headlineAccent`
              is editable copy, and if it ever grows long enough to wrap, a
              centred rule floats between the two lines instead of marking where
              the phrase begins. The margin is half a 38px/1.2 line box, less the
              rule's own 3px. */}
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: 20, marginTop: 26 }}>
            <div
              style={{
                width: 56,
                height: 3,
                marginTop: 20,
                flexShrink: 0,
                backgroundColor: c.accent,
              }}
            />
            <div
              style={{
                fontSize: 38,
                fontWeight: 600,
                lineHeight: 1.2,
                letterSpacing: -0.5,
                color: c.accent,
              }}
            >
              {hero.headlineAccent.replace(/\.$/, '')}
            </div>
          </div>

          <div style={{ fontSize: 30, color: c.muted, marginTop: 26, maxWidth: 900, lineHeight: 1.4 }}>
            {credential}
          </div>
        </div>

        {/* ── Footer rail: stack on the left, host on the right. The stack line
               comes from the proof strip, so it stays one edit away. ── */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderTop: `1px solid ${c.lineBright}`,
            paddingTop: 26,
            fontFamily: 'JetBrains Mono',
            fontSize: 22,
          }}
        >
          <div style={{ color: c.muted }}>{coreStack}</div>
          <div style={{ color: c.dim }}>{displayHost(profile.siteUrl)}</div>
        </div>
      </div>
    ),
    { ...size, fonts },
  )
}
