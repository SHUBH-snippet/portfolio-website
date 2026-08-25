import { ImageResponse } from 'next/og'
import { profile } from '@/content/profile'
import { getProject } from '@/content/work/projects'
import { caseStudySlugs } from '@/lib/work'
import { OG_SIZE, OG_CONTENT_TYPE, ogColors as c, loadOgFonts, displayHost } from '@/lib/og'

/**
 * The share card for a case study.
 *
 * These pages exist to be pasted into job applications, so this image is doing
 * work in a context the site never sees: a link preview in an ATS, an email, a
 * recruiter's Slack. It leads with the project title and the one-line problem
 * statement, because "Realtime Notes" alone tells a reader nothing.
 *
 * The `SAMPLE` marker is not decoration. `projects.ts` flags written-as-a-model
 * case studies, the page says so in prose, and it would be a strange kind of
 * honesty for the shareable image — the part most likely to travel without its
 * context — to be the one place that leaves it out.
 *
 * Same Satori rules as the site card: flexbox only, explicit `display: flex` on
 * anything with more than one child, hex instead of custom properties.
 */

/** Mirrors the page: awaiting works whether Next passes params or a promise. */
type RouteParams = { params: Promise<{ slug: string }> }

/** Accent rule geometry, shared so the stack line can indent to match it. */
const RULE_WIDTH = 56
const RULE_GAP = 20

/**
 * Without this the image route does not inherit the page's params and Next
 * marks it `ƒ Dynamic` — which would mean rendering a PNG and reading two font
 * files off disk on every crawler request, for an image that is identical every
 * time. Same source of truth as the page, so the two cannot cover different sets
 * of slugs.
 */
export async function generateStaticParams() {
  const slugs = await caseStudySlugs()
  return slugs.map((slug) => ({ slug }))
}

/**
 * `generateImageMetadata` rather than a static `alt` export, purely so the alt
 * text can name the project. `og:image:alt` is what a screen reader reads out
 * when this card appears in a timeline, and four different cards that all
 * announce "Case study" would be worse than useless.
 *
 * `id` is a constant, not the slug: Next calls this once with empty params while
 * it collects the route's metadata ids, so anything derived from `params` is
 * undefined at that point — and an undefined `id` fails the build outright.
 * The slug is already in the URL, so the id has no work to do beyond existing.
 */
export async function generateImageMetadata({ params }: RouteParams) {
  const { slug } = await params
  const project = getProject(slug)

  return [
    {
      id: 'card',
      size: OG_SIZE,
      contentType: OG_CONTENT_TYPE,
      alt: project
        ? `${project.title} — ${project.tagline}. Case study by ${profile.name}, ${profile.role}.`
        : `Case study by ${profile.name}, ${profile.role}.`,
    },
  ]
}

export default async function Image({ params }: RouteParams) {
  const { slug } = await params
  const [project, fonts] = await Promise.all([Promise.resolve(getProject(slug)), loadOgFonts()])

  // Unreachable in practice — the segment sets `dynamicParams = false`, so only
  // slugs from generateStaticParams render. Guarded anyway: a card with the
  // site's own name is a better failure than a thrown build.
  const title = project?.title ?? profile.name
  const tagline = project?.tagline ?? profile.role
  const meta = project ? `Case study · ${project.year}` : 'Case study'
  const stack = project?.stack.join(' · ') ?? ''
  const attribution = `${profile.name} · ${profile.role}`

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
          backgroundImage: `linear-gradient(${c.line} 1px, transparent 1px), linear-gradient(90deg, ${c.line} 1px, transparent 1px)`,
          backgroundSize: '48px 48px',
          padding: '64px 72px',
          fontFamily: 'Inter',
          color: c.ink,
        }}
      >
        {/* ── Eyebrow: what this is, plus the sample marker when it applies. ── */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 14,
              fontFamily: 'JetBrains Mono',
              fontSize: 22,
              letterSpacing: 2,
              textTransform: 'uppercase',
              color: c.accent,
            }}
          >
            <div style={{ width: 12, height: 12, borderRadius: 6, backgroundColor: c.accent }} />
            {meta}
          </div>

          {project?.sample && (
            <div
              style={{
                fontFamily: 'JetBrains Mono',
                fontSize: 18,
                letterSpacing: 2,
                textTransform: 'uppercase',
                color: c.dim,
                border: `1px solid ${c.lineBright}`,
                borderRadius: 4,
                padding: '7px 14px',
              }}
            >
              Sample
            </div>
          )}
        </div>

        {/* ── Title, the problem in one line, then the stack. Type scale steps
               down from the home card's 92px because a project title runs longer
               than a name and has to survive wrapping to two lines. ── */}
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontSize: 76, fontWeight: 600, letterSpacing: -2.5, lineHeight: 1.08 }}>
            {title}
          </div>

          {/* flex-start rather than center: the longer taglines wrap to two
              lines, and a rule centred against a two-line block floats in the
              gap between them instead of marking where the text starts. The
              margin is half of one 32px/1.35 line box, less the rule's 3px. */}
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: RULE_GAP, marginTop: 28 }}>
            <div
              style={{
                width: RULE_WIDTH,
                height: 3,
                marginTop: 20,
                flexShrink: 0,
                backgroundColor: c.accent,
              }}
            />
            <div style={{ fontSize: 32, color: c.muted, lineHeight: 1.35 }}>{tagline}</div>
          </div>

          {/* The stack gets its own line instead of sharing the footer rail with
               the attribution. `space-between` guarantees no minimum gap, so a
               long stack — "TypeScript · Recursive-descent parser · Vitest ·
               Changesets" — ran straight into the name. Indented to the tagline's
               text edge so the two read as one block. */}
          <div
            style={{
              fontFamily: 'JetBrains Mono',
              fontSize: 21,
              color: c.dim,
              marginTop: 34,
              marginLeft: RULE_WIDTH + RULE_GAP,
            }}
          >
            {stack}
          </div>
        </div>

        {/* ── Footer rail: attribution left, host right. Both short and fixed in
               length, which is what makes `space-between` safe here. The name is
               down here rather than at the top because the project is the
               headline; whose it is answers the second question, not the first. ── */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderTop: `1px solid ${c.lineBright}`,
            paddingTop: 26,
            fontFamily: 'JetBrains Mono',
            fontSize: 21,
          }}
        >
          <div style={{ color: c.muted }}>{attribution}</div>
          <div style={{ color: c.dim }}>{displayHost(profile.siteUrl)}</div>
        </div>
      </div>
    ),
    { ...OG_SIZE, fonts },
  )
}
