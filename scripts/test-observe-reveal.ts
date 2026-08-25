// Unit check for lib/motion.ts — the only hand-written JS in the reveal system.
//
// The browser pane can't exercise IntersectionObserver (a hidden pane doesn't
// composite, so no observer of any kind fires), so the logic is verified here
// against a fake observer instead.
//
//   node --experimental-strip-types scripts/test-observe-reveal.ts
//
// `scripts/` is excluded from tsconfig.json on purpose: Node's type stripping
// resolves the real file, so imports here need the `.ts` extension the bundler
// forbids — and the fallback test appends `?nocache=` to get a fresh module
// instance, which is a runtime resolution trick tsc has no way to model.

const instances: FakeObserver[] = []

interface Entry {
  target: FakeEl
  isIntersecting: boolean
}

class FakeObserver {
  callback: (entries: Entry[], self: FakeObserver) => void
  options: { rootMargin?: string }
  observed = new Set<FakeEl>()
  unobserved: FakeEl[] = []

  constructor(cb: (entries: Entry[], self: FakeObserver) => void, options: { rootMargin?: string }) {
    this.callback = cb
    this.options = options
    instances.push(this)
  }

  observe(el: FakeEl) {
    this.observed.add(el)
  }

  unobserve(el: FakeEl) {
    this.observed.delete(el)
    this.unobserved.push(el)
  }

  disconnect() {
    this.observed.clear()
  }

  /** Simulate the element crossing the threshold. */
  trigger(el: FakeEl, isIntersecting = true) {
    this.callback([{ target: el, isIntersecting }], this)
  }
}

type FakeEl = { dataset: Record<string, string>; tag: string }
const el = (tag: string): FakeEl => ({ dataset: {}, tag })

const results: string[] = []
let failures = 0

function check(name: string, condition: boolean, detail = '') {
  if (condition) {
    results.push(`  PASS  ${name}`)
  } else {
    failures += 1
    results.push(`  FAIL  ${name}${detail ? ` — ${detail}` : ''}`)
  }
}

// ---------------------------------------------------------------------------

;(globalThis as Record<string, unknown>).IntersectionObserver = FakeObserver
;(globalThis as Record<string, unknown>).window = globalThis

const { observeReveal } = await import('../lib/motion.ts')

const a = el('a')
const b = el('b')
const cleanupA = observeReveal(a as unknown as HTMLElement)
observeReveal(b as unknown as HTMLElement)

check('creates exactly one observer for many elements', instances.length === 1, `got ${instances.length}`)
check('uses the -80px bottom root margin', instances[0].options.rootMargin === '0px 0px -80px 0px', instances[0].options.rootMargin)
check('observes both elements', instances[0].observed.size === 2, `got ${instances[0].observed.size}`)
check('does not reveal anything up front', !('shown' in a.dataset) && !('shown' in b.dataset))

// A non-intersecting entry must not reveal.
instances[0].trigger(a, false)
check('ignores a non-intersecting entry', !('shown' in a.dataset))

// Intersecting reveals, and only that element.
instances[0].trigger(a, true)
check('sets data-shown on intersect', a.dataset.shown === '')
check('leaves siblings alone', !('shown' in b.dataset))

// Reveals fire once: the element must stop being watched.
check('unobserves after revealing', instances[0].unobserved.includes(a))
check('watch list shrinks', instances[0].observed.size === 1, `got ${instances[0].observed.size}`)

// Cleanup on unmount must be safe to call after an automatic unobserve.
cleanupA()
check('cleanup after reveal does not throw', true)

// Cleanup before reveal stops the element being watched.
const c = el('c')
const cleanupC = observeReveal(c as unknown as HTMLElement)
cleanupC()
check('cleanup before reveal unobserves', instances[0].unobserved.includes(c))

// Fallback: no IntersectionObserver at all must show content, never hide it.
delete (globalThis as Record<string, unknown>).IntersectionObserver
const fresh = await import(`../lib/motion.ts?nocache=${process.pid}`)
const d = el('d')
fresh.observeReveal(d as unknown as HTMLElement)
check('no-IO fallback reveals immediately', d.dataset.shown === '')

// ---------------------------------------------------------------------------

console.log('\nobserveReveal\n' + results.join('\n'))
console.log(`\n${failures === 0 ? 'all passed' : `${failures} FAILED`}\n`)
process.exit(failures === 0 ? 0 : 1)
