import { hire, profile, telHref } from '@/content/profile'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { Button, ArrowDown, ArrowUpRight } from '@/components/ui/Button'
import { AvailabilityPill } from '@/components/ui/Availability'
import { CopyEmail } from '@/components/ui/CopyEmail'
import { Reveal } from '@/components/motion/Reveal'

/**
 * The closing CTA — the last thing on the page, and the reason for the other
 * eight sections.
 *
 * Two actions only: take the résumé, or get the email address. Anything else
 * here (a contact form, a calendar embed, a third social link) competes with
 * those two and adds a step to the thing the whole site is optimising for.
 *
 * The blueprint grid reappears behind it, bookending the hero, so the page ends
 * where it started rather than just stopping.
 *
 * A server component. The single client boundary is <CopyEmail>.
 */
export function HireBlock() {
  /**
   * `external: false` for the phone number — it opens a dialer, not a tab, so it
   * gets neither `target="_blank"` nor the outbound arrow. Recruiters in India
   * still call first; the number is on the résumé anyway, so hiding it here only
   * costs a step. Deleting `profile.phone` removes it from the whole site.
   */
  const contacts = [
    { label: profile.phone, href: telHref(), external: false },
    { label: 'GitHub', href: profile.github, external: true },
    { label: 'LinkedIn', href: profile.linkedin, external: true },
  ]

  return (
    <section
      id="hire"
      aria-labelledby="hire-heading"
      className="relative isolate overflow-hidden border-t border-line band"
    >
      <div aria-hidden className="grid-bg absolute inset-0 -z-10 opacity-70" />

      <div className="shell">
        <Reveal className="max-w-3xl">
          <SectionLabel index="07">{hire.label}</SectionLabel>

          <h2 id="hire-heading" className="mt-6 text-h2 font-medium text-ink">
            <span className="block">{hire.headline}</span>
            <span className="block text-accent">{hire.headlineAccent}</span>
          </h2>

          <p className="mt-6 text-lead leading-relaxed text-muted">{hire.lead}</p>
        </Reveal>

        <Reveal delay={0.1} className="mt-10">
          <div className="flex flex-wrap items-center gap-4">
            <Button href={profile.resumeUrl} download>
              Résumé
              <ArrowDown />
            </Button>

            <CopyEmail email={profile.email} />
          </div>

          <p className="mt-5 text-sm text-dim">{hire.note}</p>
        </Reveal>

        {/* Restating availability at the exit is the point of the section: the
            visitor who scrolled this far is deciding whether to act now. */}
        <Reveal
          delay={0.15}
          className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-5 border-t border-line pt-8"
        >
          <AvailabilityPill />

          <ul className="flex flex-wrap items-center gap-x-6 gap-y-3">
            {contacts.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  {...(item.external ? { target: '_blank', rel: 'noreferrer noopener' } : {})}
                  className="group inline-flex items-center gap-1.5 font-mono text-label uppercase text-muted transition-colors hover:text-accent"
                >
                  {item.label}
                  {item.external && <ArrowUpRight />}
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
