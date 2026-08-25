# Portfolio — Shubhang Krishan

Personal site and engineering portfolio. Full-stack developer, Noida — B.Tech CSE (AI/ML), NIET 2026.

**Live:** [shubhangkrishan.vercel.app](https://shubhangkrishan.vercel.app) · **Résumé:** [/resume.pdf](public/resume.pdf)

Built with Next.js 16 (App Router), React 19, TypeScript and Tailwind CSS 4. Fully static — no server runs at request time.

---

## What this is

A hiring portfolio, not a landing page. It leads with four checkable facts, then spends most of its length on four build write-ups that explain *why* each system is shaped the way it is — the part a CV can't carry.

The signature interaction is a **clickable architecture diagram** on every case study: pick a node, read what that piece does and what it cost. It's hand-built SVG driven by a typed layout model, not a graph library.

Sections, in order, each answering one question a hiring manager actually has:

| # | Section | Answers |
|---|---------|---------|
| 01 | Work | Can you build things? |
| 02 | Approach | How do you decide? |
| 03 | Stack | Do you know the tools? |
| 04 | Experience | Has anyone paid you to do this? |
| 05 | How I work | Will you be good to work with? |
| 06 | About | Who are you? |
| 07 | Contact | How do I reach you? |

---

## Engineering notes

The decisions worth defending in an interview:

**No animation library.** The plan called for Framer Motion. Measuring it against the 150 kB route-JS budget showed it didn't fit, so every transition is CSS — `@keyframes` plus a single `IntersectionObserver` that adds one class. Stagger is `:nth-child` delays, enumerated in `app/globals.css`. `prefers-reduced-motion` disables all of it.

**Architecture diagrams are validated at build time.** `lib/diagram.ts` runs `assertArchitecture()` at module import, so `next build` fails on a duplicate node id, two nodes in the same grid cell, an edge pointing at a node that doesn't exist, a happy-path step with no declared edge between it and the next one, or a label too long for its box. A diagram that would render wrong can't reach production.

**Content is guarded the same way.** `lib/work.ts` throws at build if a case study is missing its MDX, ships frontmatter it shouldn't, doesn't render `<Architecture />`, or opens with an `# h1` that would duplicate the page title. An orphaned content directory is a build error, not a 404 discovered later.

**Diagrams degrade rather than scroll.** Below `md` the SVG is replaced by an ordered accordion of the same nodes — same content, same source of truth, no pinch-zoom. Both trees render; one is `aria-hidden`.

**One file owns identity.** Name, role, contact, availability, proof points and copy all live in [`content/profile.ts`](content/profile.ts). The page, the `<title>`, the JSON-LD `Person` schema and both OG image generators read from it, so structured data can't drift from what's visible — the failure mode that makes rich results wrong in the way nobody notices.

**OG cards are generated, not designed.** `next/og` renders them at build time from the same content. Satori is flexbox-only and can't resolve CSS custom properties, so `lib/og.ts` keeps a parallel hex palette; the fonts in `assets/fonts/` are TTF for the same reason (Satori doesn't read WOFF2) and are committed because the build needs them.

**Hairlines are a 1px grid gap.** `gap-px` over a `bg-line` container, cells on `bg-canvas` — even 1px rules with no doubling at seams and no half-pixel rounding. The catch is that an odd item count leaves a hole that renders as a grey rectangle, which is a real bug this repo has fixed once; see `isLastOfOddSet` in [`components/home/Experience.tsx`](components/home/Experience.tsx).

---

## Measured

Numbers from this repo, reproducible with the commands beside them. Nothing here is estimated.

| | | |
|---|---|---|
| Route JS, home | **149.6 kB** gzipped | `npm run measure http://localhost:3000/ 150` |
| Route JS, case study | **147.9 kB** gzipped | same, with any `/work/<slug>` |
| TypeScript errors | **0** | `npm run typecheck` |
| Routes prerendered | **11 / 11** static | `npm run build` |
| Text contrast | **5.2:1** and **6.44:1** — both WCAG AA | measured against `#0B0D10` |

Lighthouse has not been run in this environment, so no score is claimed here.

The 150 kB budget is a hard one: the home route has 0.4 kB of headroom. Keeping the Experience section a server component is what bought it. Adding a client component to the home page will exceed the budget, and `scripts/measure-route-js.mjs` exits non-zero when it does.

---

## Running it

Requires Node 20+.

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

| Command | Does |
|---|---|
| `npm run dev` | Dev server with HMR |
| `npm run build` | Production build — runs every content and diagram assertion |
| `npm start` | Serve the production build |
| `npm run typecheck` | `tsc --noEmit`, strict, with `noUncheckedIndexedAccess` |
| `npm run measure` | Route JS against the budget — needs a server running |

There is deliberately no `lint` script: Next 16 removed `next lint`, and a script that silently does nothing is worse than an absent one. Type checking is the gate.

To check the bundle, build, serve, then measure:

```bash
npm run build && npm start
```

```bash
npm run measure http://localhost:3000/ 150
```

It exits non-zero over budget, so it works as a CI step. `scripts/fetch-og-fonts.mjs` re-downloads the OG font files if `assets/fonts/` is ever emptied. `scripts/test-observe-reveal.ts` unit-tests the reveal observer (`node --experimental-strip-types scripts/test-observe-reveal.ts`).

---

## Layout

```
app/                       App Router — layout, home, sitemap, robots, OG image
  work/[slug]/             Case study route + its own OG card
components/
  home/                    Hero, ProofStrip, WorkGrid, Approach, StackSpine,
                           Experience, TeamSection, About, HireBlock
  work/                    ArchitectureDiagram and case-study chrome
  layout/                  Nav, Footer, SetupBar
  motion/                  Reveal / RevealGroup / RevealItem (CSS-driven)
  mdx/  ui/                MDX component map, primitives
content/
  profile.ts               ← identity and copy: the one file to edit
  experience.ts            Roles, education, certifications
  work/
    projects.ts            Case study index
    architectures.ts       Typed diagram definitions
    <slug>/index.mdx       Write-up body
    _TEMPLATE/             Starting point for a new case study
lib/
  diagram.ts               Layout geometry + build-time assertions
  work.ts                  Content loading + build-time guards
  og.ts                    Shared OG canvas, palette, font loading
assets/fonts/              TTFs for OG generation (committed — the build reads them)
public/                    resume.pdf, portrait.jpg, static assets
scripts/                   Bundle measurement, font fetch, reveal test
```

## Adding a case study

1. Copy `content/work/_TEMPLATE/` to `content/work/<slug>/`.
2. Add the entry to `content/work/projects.ts`.
3. Add its diagram to `content/work/architectures.ts`.
4. `npm run build` — the assertions will tell you precisely what's missing.

---

## Deployment

Every route is static, so any host works. Deployed on Vercel: import the repo, accept the detected Next.js defaults, no environment variables and no build configuration needed.

One thing to set by hand — `profile.siteUrl` in [`content/profile.ts`](content/profile.ts) must match the real domain. It's the base for `metadataBase`, both OG cards, the canonical tags, `sitemap.xml` and the JSON-LD, so a wrong value is invisible on the page and wrong everywhere a link is unfurled. A banner renders in-app until it's confirmed.

For a static host without Next.js support (GitHub Pages, S3), add `output: 'export'` to `next.config.ts` and re-verify the generated OG images.

---

## Contact

**Shubhang Krishan** — [krishanshubhang@gmail.com](mailto:krishanshubhang@gmail.com) · [LinkedIn](https://linkedin.com/in/shubhangkrishan) · [GitHub](https://github.com/SHUBH-snippet)

Open to full-time full-stack, frontend or backend roles — Delhi NCR, elsewhere in India, or remote.

---

The code is available to read and learn from. The written content, résumé, photograph and project write-ups are mine; please don't reuse them as your own.
