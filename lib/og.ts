import { readFile } from 'node:fs/promises'
import path from 'node:path'

/**
 * Shared plumbing for the two OG image routes (`app/opengraph-image.tsx` and
 * `app/work/[slug]/opengraph-image.tsx`).
 *
 * ─── Fonts ───────────────────────────────────────────────────────────────────
 * Satori — the renderer inside `next/og` — rasterises text itself and only
 * understands TTF/OTF/WOFF. The site's own fonts come from `next/font/google`,
 * which emits WOFF2, which Satori cannot read. So these routes load their own
 * TrueType copies, vendored under `assets/fonts/` by `scripts/fetch-og-fonts.mjs`.
 * They are read from disk at build time (both cards are statically prerendered),
 * so no request leaves the machine to draw them.
 *
 * ─── Colours ─────────────────────────────────────────────────────────────────
 * Duplicated from the `@theme` block in `globals.css` as literal hex, because
 * Satori resolves no CSS custom properties — `var(--color-accent)` renders as
 * black. Kept in the same order as the source so a drift is easy to spot.
 */

export const OG_SIZE = { width: 1200, height: 630 }
export const OG_CONTENT_TYPE = 'image/png'

export const ogColors = {
  canvas: '#0b0d10',
  surface: '#12151a',
  line: '#1f242c',
  lineBright: '#2f3743',
  ink: '#e6e9ef',
  muted: '#8b95a6',
  dim: '#788598',
  accent: '#5ee6a8',
  accentInk: '#04140d',
} as const

const FONT_DIR = path.join(process.cwd(), 'assets', 'fonts')

/**
 * Font data in the shape `ImageResponse` wants. `weight`/`style` are literal
 * types (not widened to `number`/`string`) so the array satisfies next/og's
 * `FontOptions[]` without a cast at the call site.
 */
export async function loadOgFonts() {
  const [interRegular, interSemibold, mono] = await Promise.all([
    readFile(path.join(FONT_DIR, 'Inter-400.ttf')),
    readFile(path.join(FONT_DIR, 'Inter-600.ttf')),
    readFile(path.join(FONT_DIR, 'JetBrainsMono-400.ttf')),
  ])

  return [
    { name: 'Inter', data: interRegular, weight: 400 as const, style: 'normal' as const },
    { name: 'Inter', data: interSemibold, weight: 600 as const, style: 'normal' as const },
    { name: 'JetBrains Mono', data: mono, weight: 400 as const, style: 'normal' as const },
  ]
}

/**
 * The host a share card should show — `example.com`, not `https://example.com/`.
 * Falls back to the raw string if `siteUrl` is somehow unparseable, since a card
 * that renders is better than a build that fails over a footer line.
 */
export function displayHost(siteUrl: string): string {
  try {
    return new URL(siteUrl).host
  } catch {
    return siteUrl.replace(/^https?:\/\//, '').replace(/\/$/, '')
  }
}
