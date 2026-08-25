/**
 * Vendors the font files the OG image routes need into `assets/fonts/`.
 *
 *   node scripts/fetch-og-fonts.mjs
 *
 * ─── Why this script exists ──────────────────────────────────────────────────
 *
 * Satori (the renderer behind `next/og`) rasterises text itself rather than
 * asking a browser to, so it needs real font data handed to it — and it can only
 * parse TTF, OTF and WOFF. `next/font/google`, which the site itself uses, emits
 * only WOFF2. So the OG routes cannot reuse the site's fonts, and they cannot
 * fall back to a system font either: there are no fonts installed next to a
 * serverless function.
 *
 * The files are committed rather than fetched during `next build`. The whole
 * reason the site self-hosts its fonts is that a build shouldn't depend on
 * Google being reachable; making the OG images do exactly that would give the
 * principle up for two images. Vendored files also mean the bytes can't change
 * underneath a deploy.
 *
 * Run this script again only to change or add a weight.
 *
 * ─── Why the User-Agent ──────────────────────────────────────────────────────
 *
 * Google Fonts content-negotiates on User-Agent and serves modern clients WOFF2
 * exclusively. Older UA strings get older formats, so this asks as a browser
 * that predates WOFF entirely. Two nearby answers are wrong and worth naming,
 * because both look like success:
 *
 *   MSIE 6      → EOT. Magic bytes are the little-endian file length, not a
 *                 recognisable tag, and Satori rejects it.
 *   Chrome 4    → WOFF. Satori does parse this, but see FORMAT below.
 *   Android 2.2 → TTF. What we want.
 *
 * If Google ever stops serving TTF here the assertion at the bottom fails
 * loudly, which is the point — a silently truncated or wrong-format file would
 * otherwise surface much later as a blank OG image.
 */

import { mkdir, writeFile } from 'node:fs/promises'
import path from 'node:path'
import process from 'node:process'

/**
 * Stock browser from Android 2.2, which supports TrueType and nothing newer.
 */
const LEGACY_UA =
  'Mozilla/5.0 (Linux; U; Android 2.2; en-us; DROID2 Build/S273) AppleWebKit/533.1 (KHTML, like Gecko) Version/4.0 Mobile Safari/533.1'

/**
 * TTF over the ~50% smaller WOFF. Satori supports both, but these files are
 * read at build time and never shipped to a browser, so the only thing the
 * saving would buy is a slightly smaller repo — not worth depending on the
 * narrower of two code paths for.
 */
const FORMAT = 'truetype'

/** The four bytes every TrueType file starts with (`sfntVersion` 1.0). */
const TTF_MAGIC = '00010000'

const OUT_DIR = path.join(process.cwd(), 'assets', 'fonts')

/**
 * Deliberately short. Every weight here is one more file in the repo, so each
 * one has to be doing visible work on the card:
 *   Inter 400 — the description line
 *   Inter 600 — the name and the project title
 *   JetBrains Mono 400 — the eyebrow, the stack line, the footer
 */
const FONTS = [
  { file: 'Inter-400.ttf', family: 'Inter', weight: 400 },
  { file: 'Inter-600.ttf', family: 'Inter', weight: 600 },
  { file: 'JetBrainsMono-400.ttf', family: 'JetBrains Mono', weight: 400 },
]

async function main() {
  await mkdir(OUT_DIR, { recursive: true })

  for (const font of FONTS) {
    const bytes = await download(font)
    await writeFile(path.join(OUT_DIR, font.file), bytes)
    console.log(`  ${font.file.padEnd(24)} ${kb(bytes.length).padStart(8)}`)
  }

  console.log(`\nWrote ${FONTS.length} files to assets/fonts/. Commit them.`)
}

async function download({ family, weight, file }) {
  const api = new URL('https://fonts.googleapis.com/css2')
  api.searchParams.set('family', `${family}:wght@${weight}`)

  const css = await text(api, `stylesheet for ${family} ${weight}`)

  // Anchored on the format, so a response that only offers WOFF2 fails here
  // rather than silently writing something Satori can't read.
  const match = css.match(new RegExp(String.raw`src: url\((.+?)\) format\('${FORMAT}'\)`))
  if (!match?.[1]) {
    throw new Error(
      `No ${FORMAT} source for ${family} ${weight}. Google may have changed how it ` +
        `negotiates on User-Agent. Response was:\n${css}`,
    )
  }

  const bytes = new Uint8Array(await buffer(match[1], file))
  const magic = [...bytes.slice(0, 4)].map((b) => b.toString(16).padStart(2, '0')).join('')
  if (magic !== TTF_MAGIC) {
    throw new Error(`${file} is not TrueType: magic ${magic}, expected ${TTF_MAGIC}.`)
  }

  return bytes
}

async function text(url, what) {
  const response = await fetch(url, { headers: { 'User-Agent': LEGACY_UA } })
  if (!response.ok) throw new Error(`${response.status} fetching ${what}.`)
  return response.text()
}

async function buffer(url, what) {
  const response = await fetch(url, { headers: { 'User-Agent': LEGACY_UA } })
  if (!response.ok) throw new Error(`${response.status} fetching ${what}.`)
  return response.arrayBuffer()
}

function kb(bytes) {
  return `${(bytes / 1024).toFixed(1)} kB`
}

main().catch((error) => {
  console.error(`\nfetch-og-fonts failed: ${error.message}`)
  process.exit(1)
})
