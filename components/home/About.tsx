import { about, profile } from '@/content/profile'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { AvailabilityDot } from '@/components/ui/Availability'
import { Reveal } from '@/components/motion/Reveal'
import { PortraitMark } from '@/components/home/PortraitMark'

/**
 * The human paragraph. Short by design — by this depth a visitor either wants to
 * meet the person or is checking one last box, and neither is served by a wall of
 * text.
 *
 * The portrait slot is an either/or rather than an image with a fallback behind
 * it: `about.photo` is null until a real file exists, and until then the frame
 * holds a generated mark seeded from the name. Layering the two would mean a
 * missing file paints a broken-image icon over the art, and an `onError` handler
 * to prevent that would turn this whole section into a client component for the
 * sake of an asset that is not there yet.
 *
 * When a photo does exist, `<img>` is used directly rather than next/image: one
 * static, correctly sized, below-the-fold asset does not need a loader.
 */
export function About() {
  return (
    <section id="about" className="band border-t border-line">
      <div className="shell">
        <div className="grid gap-12 md:grid-cols-[1fr_minmax(0,20rem)] md:gap-16">
          <Reveal className="order-2 max-w-2xl md:order-1">
            <SectionLabel index="06" as="h2">
              About
            </SectionLabel>

            <div className="mt-8 space-y-5 text-lead leading-relaxed text-muted">
              {about.paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 24)}>{paragraph}</p>
              ))}
            </div>

            <p className="mt-8 inline-flex items-center gap-2.5 font-mono text-label uppercase text-dim">
              <AvailabilityDot />
              <span>
                {profile.available ? 'Open to full-time roles' : 'Not currently looking'} ·{' '}
                {profile.location}
              </span>
            </p>
          </Reveal>

          <Reveal delay={0.1} className="order-1 md:order-2">
            <figure className="mx-auto w-full max-w-xs md:mx-0">
              <div className="relative aspect-square overflow-hidden rounded-md border border-line bg-surface">
                {about.photo ? (
                  <img
                    src={about.photo}
                    alt={`${profile.name}, ${profile.role}`}
                    width={330}
                    height={440}
                    loading="lazy"
                    decoding="async"
                    // The source is a 3:4 portrait in a 1:1 frame, so something
                    // gets cropped either way. Centred — the default — takes 55px
                    // off the top and cuts into the head; 18% from the top keeps
                    // a little headroom and trims the chest instead. Tuned to
                    // this file's proportions, so re-check it if the photo
                    // changes rather than assuming the number transfers.
                    className="size-full object-cover object-[center_18%]"
                  />
                ) : (
                  <PortraitMark seed={profile.name} initials={initialsOf(profile.name)} />
                )}
              </div>

              {/* IDE-style caption strip, tying the frame back to the rest of the
                  furniture on the site. */}
              <figcaption className="mt-3 flex items-center justify-between font-mono text-[0.6875rem] text-dim">
                <span>{about.photo ?? 'portrait.jpg — not added yet'}</span>
                <span aria-hidden>{about.photo ? 'portrait' : 'generated'}</span>
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

/**
 * First letter of the first and last words. Falls back to a single letter for a
 * one-word name, and to nothing at all rather than rendering a stray glyph if the
 * field is somehow empty.
 */
function initialsOf(name: string): string {
  const words = name.trim().split(/\s+/).filter(Boolean)
  if (words.length === 0) return ''
  const first = words[0]?.[0] ?? ''
  const last = words.length > 1 ? (words[words.length - 1]?.[0] ?? '') : ''
  return (first + last).toUpperCase()
}
