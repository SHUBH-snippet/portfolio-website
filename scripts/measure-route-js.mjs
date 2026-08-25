// Measures what a route's initial HTML actually asks a browser to download.
//
// Turbopack prints no per-route sizes and .next/build-manifest.json is empty
// under it, so summing .next/static/chunks/* overcounts — that total spans every
// route in the app. The only honest source is the served HTML: whatever it
// references is, by definition, what the route loads.
//
// `noModule` scripts are reported separately, not counted. They are the core-js
// legacy bundle, which any browser supporting ES modules skips entirely; Next's
// own "First Load JS" figure excludes them on the same grounds.
//
//   node scripts/measure-route-js.mjs http://localhost:3000/ [budget-kb]

import { gzipSync } from 'node:zlib'
import { readFile, stat } from 'node:fs/promises'

const url = process.argv[2] ?? 'http://localhost:3000/'
const budgetKb = Number(process.argv[3] ?? 150)

const html = await fetch(url).then((r) => {
  if (!r.ok) throw new Error(`${url} -> ${r.status}`)
  return r.text()
})

const scripts = [...html.matchAll(/<script\b[^>]*?\bsrc="(\/_next\/static\/[^"]+?\.js)"[^>]*>/g)].map(
  (m) => ({ src: m[1], legacy: /\bnoModule\b/i.test(m[0]) }),
)

// Dedupe by src, keeping the stricter (non-legacy) classification.
const byyrc = new Map()
for (const s of scripts) {
  const prev = byyrc.get(s.src)
  byyrc.set(s.src, { src: s.src, legacy: prev ? prev.legacy && s.legacy : s.legacy })
}

const rows = []
for (const { src, legacy } of byyrc.values()) {
  const file = '.next' + src.slice('/_next'.length)
  try {
    const [buf, info] = await Promise.all([readFile(file), stat(file)])
    rows.push({ src, legacy, gz: gzipSync(buf, { level: 9 }).length, raw: info.size })
  } catch {
    rows.push({ src, legacy, gz: 0, raw: 0, missing: true })
  }
}
rows.sort((a, b) => Number(a.legacy) - Number(b.legacy) || b.gz - a.gz)

const sum = (list, key) => list.reduce((a, r) => a + r[key], 0)
const modern = rows.filter((r) => !r.legacy)
const legacy = rows.filter((r) => r.legacy)

console.log(`\n${url}`)
console.log(`${rows.length} script(s) in the initial HTML\n`)
for (const r of rows) {
  const tag = r.missing ? '  MISSING' : r.legacy ? '  noModule — not counted' : ''
  console.log(
    `  ${(r.gz / 1024).toFixed(1).padStart(7)} kB gz  ${(r.raw / 1024).toFixed(1).padStart(7)} kB raw  ${r.src.replace('/_next/static/', '')}${tag}`,
  )
}

const kb = sum(modern, 'gz') / 1024
console.log('-'.repeat(74))
console.log(
  `  ${kb.toFixed(1).padStart(7)} kB gz  ${(sum(modern, 'raw') / 1024).toFixed(1).padStart(7)} kB raw  FIRST LOAD JS (${modern.length} chunks)`,
)
if (legacy.length) {
  console.log(
    `  ${(sum(legacy, 'gz') / 1024).toFixed(1).padStart(7)} kB gz  ${(sum(legacy, 'raw') / 1024).toFixed(1).padStart(7)} kB raw  legacy polyfills, ES-module browsers skip these`,
  )
}
const pass = kb < budgetKb
console.log(
  `\n  budget ${budgetKb} kB gz -> ${pass ? 'PASS' : 'FAIL'}, ${(budgetKb - kb).toFixed(1)} kB ${pass ? 'headroom' : 'over'}\n`,
)

// Exit code, not just a printed verdict — a budget that can't fail a pipeline is
// a comment. `exitCode` rather than `exit(1)` so the report above still flushes.
if (!pass) process.exitCode = 1
