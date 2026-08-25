/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  THE ONE FILE YOU EDIT.
 * ─────────────────────────────────────────────────────────────────────────────
 *  Everything identity-related lives here: hero, nav, footer, hire block,
 *  <title>, OG images and JSON-LD all read from this object. Nothing is
 *  hardcoded in a component, so changing your name here changes it everywhere.
 *
 *  Every claim below is traceable to a line on the résumé in public/resume.pdf.
 *  That constraint is deliberate: the one thing that sinks an early-career
 *  portfolio in an interview is a sentence the candidate cannot defend, so the
 *  site says less than it could rather than more than it can.
 */

export interface Profile {
  name: string
  /** Used where the full name is too long (nav wordmark, mobile). */
  shortName: string
  role: string
  /** Location as a human would say it. Shown next to the availability dot. */
  location: string
  email: string
  /**
   * Display form; `telHref()` derives the dialable one. Present because in the
   * Indian market a recruiter's first move is a call, and the number is already
   * in the résumé PDF this site serves — hiding it from the page while shipping
   * it in the download would be theatre. Delete this field and the hire block
   * drops the row.
   */
  phone: string
  github: string
  linkedin: string
  resumeUrl: string
  /** Drives the availability dot everywhere. Set false when you're hired. */
  available: boolean
  availabilityNote: string
  /** Absolute site URL. Required for OG images and sitemap to be valid. */
  siteUrl: string
}

export const profile: Profile = {
  name: 'Shubhang Krishan',
  shortName: 'Shubhang Krishan',
  role: 'Full-Stack Developer',
  location: 'Noida, India',
  email: 'krishanshubhang@gmail.com',
  phone: '+91 96960 07595',
  github: 'https://github.com/SHUBH-snippet',
  linkedin: 'https://linkedin.com/in/shubhangkrishan',
  resumeUrl: '/resume.pdf',
  available: true,
  availabilityNote: 'open to relocating',
  // TODO — point this at the real deployment before sharing the site. It is the
  // base for every OG image URL, the canonical tag and the sitemap, so a wrong
  // value here is invisible on the page and wrong everywhere a link is unfurled.
  siteUrl: 'https://shubhangkrishan.vercel.app',
}

/** `+91 96960 07595` → `tel:+919696007595`. */
export function telHref(): string {
  return `tel:${profile.phone.replace(/[^\d+]/g, '')}`
}

/* ───────────────────────────── Hero ───────────────────────────── */

/**
 * Line breaks are explicit rather than left to the browser: a display-size
 * headline that wraps wherever the viewport happens to end looks accidental.
 * Each entry in `headlineLines` renders as its own line, with `headlineAccent`
 * as the final, accented one. Keep the lines short enough that they don't
 * re-wrap on a phone.
 *
 * `lead` names the two things a hiring manager is screening for in the first
 * five seconds — is there real work experience, and is there a degree — and then
 * gets out of the way. No seniority claim, because there isn't one to make yet.
 */
export const hero = {
  headlineLines: ['I build software', 'end to end —'],
  headlineAccent: 'schema to pixel.',
  lead: 'Computer-science graduate and full-stack developer. Six months shipping ITSM automation and REST integrations at Bangmetric, plus three React and Node apps I designed from the schema up.',
  primaryCta: { label: 'Résumé', href: profile.resumeUrl },
  // Points at the architecture diagram, not the project grid. The differentiator
  // gets framed before any individual project is judged.
  secondaryCta: { label: 'See how I think', href: '#approach' },
  /** IDE-style status bar along the bottom of the hero. */
  statusBar: ['~/shubhang-krishan', 'main', 'TypeScript', 'Next 16'],
}

/* ──────────────────────── Proof strip ──────────────────────── */

/**
 * Four facts, scannable in about three seconds. Every one is on the résumé and
 * checkable — the degree, the internship length, the number of builds written up
 * on this site, and the three technologies all four of them share.
 *
 * Deliberately no self-reported performance number here. A metric a visitor
 * cannot verify costs more credibility than it buys at this level.
 *
 * The `id` is not decoration. The OG card pulls two specific facts out of this
 * list, and it used to do it by array index — so reordering the strip silently
 * printed the wrong one on the share image, where nobody would notice. Read them
 * by id via `proofPoint()` instead.
 */
export const proofPoints: { id: string; value: string; label: string }[] = [
  { id: 'degree', value: 'B.Tech CSE', label: 'AI/ML · NIET 2026' },
  { id: 'experience', value: '6 months', label: 'developer internship' },
  { id: 'builds', value: '4', label: 'builds written up' },
  { id: 'stack', value: 'React · Node · SQL', label: 'core stack' },
]

/** One proof point by id, for consumers that want a named fact rather than all four. */
export function proofPoint(id: string): { id: string; value: string; label: string } | undefined {
  return proofPoints.find((point) => point.id === id)
}

/* ───────────────────────────── About ───────────────────────────── */

export const about: {
  paragraphs: string[]
  photo: string | null
} = {
  /** Two or three short paragraphs. Written as a person, not a CV. */
  paragraphs: [
    'I studied computer science with AI and machine learning at NIET, and spent most of that time building things that weren’t on the syllabus — a storefront, a job portal, an expense tracker — because a project you have to make actually work teaches you things a course can’t.',
    'My first job was the other side of that. Six months at Bangmetric configuring ServiceNow for real incident, problem and change workflows, where the question was never “does it run” but “does it survive contact with the people who use it every day.”',
    'I like the whole stack: designing the schema, writing the API, then spending an unreasonable amount of time on the interface, because the last ten percent is the part people remember. And I would rather be told my approach is wrong on day one than be right on my own.',
  ],
  /**
   * A real photo, so the generated `PortraitMark` fallback no longer renders.
   * The source is 330×440 — the crop position in About.tsx is tuned to it, so if
   * you swap the file, check the framing rather than assuming it carries over.
   */
  photo: '/portrait.jpg',
}

/* ─────────────────────────── Hire block ─────────────────────────── */

/**
 * The closing CTA. Deliberately specific about the role being asked for — a
 * generic "let's work together" costs a hiring manager the one thing this
 * section exists to save them, which is deciding whether you're a fit for the
 * req that's open.
 *
 * No response-time promise here on purpose. It's the one claim on the page you
 * can break by being busy.
 */
export const hire = {
  label: 'Contact',
  headline: 'Looking for a first team where',
  headlineAccent: 'the details are the job.',
  lead: 'I’m looking for a full-stack, frontend or backend role — in Delhi NCR, elsewhere in India, or remote. The résumé has the dates and the stack; the four write-ups here have the reasoning behind them, which is the part a CV can’t carry.',
  /** One line, under the CTAs. Tells someone what a useful first message is. */
  note: 'A couple of lines about the role and the team is plenty to start.',
}

/* ────────────────────── Setup detection (leave alone) ────────────────────── */

/**
 * The scaffolded values, repeated here so the setup bar can tell whether a field
 * has actually been filled in. Nothing needs editing in this block — replacing a
 * placeholder above is what makes the bar disappear.
 *
 * Repeating the strings is deliberate. The alternative — declaring them once and
 * referencing them from `profile` — would mean the one file you are meant to edit
 * said `name: PLACEHOLDER.name` where a name should be, which is a worse trade
 * than two copies of one string. The failure mode is harmless in the direction it
 * matters: edit a value above and the bar goes away, which is the point.
 *
 * `siteUrl` is still listed, with the *guessed* deployment URL as its
 * placeholder. It is the one field whose value cannot be checked by looking at
 * the page, so the bar keeps asking until someone confirms the real domain.
 */
const PLACEHOLDERS: Partial<Record<keyof Profile, string>> = {
  siteUrl: 'https://shubhangkrishan.vercel.app',
}

/**
 * Which identity fields are still scaffolding, in declaration order. Empty once
 * setup is done — which is how `SetupBar` knows to render nothing at all.
 */
export function placeholderFields(): string[] {
  return Object.entries(PLACEHOLDERS)
    .filter(([field, placeholder]) => profile[field as keyof Profile] === placeholder)
    .map(([field]) => field)
}
