import Link from 'next/link'
import { profile } from '@/content/profile'
import { ArrowUpRight } from '@/components/ui/Button'
import { AvailabilityDot } from '@/components/ui/Availability'

const year = 2026

export function Footer() {
  const links = [
    { label: 'GitHub', href: profile.github, external: true },
    { label: 'LinkedIn', href: profile.linkedin, external: true },
    { label: 'Email', href: `mailto:${profile.email}`, external: false },
    { label: 'Résumé', href: profile.resumeUrl, external: false },
  ]

  return (
    <footer className="border-t border-line bg-surface/30">
      <div className="shell flex flex-col gap-6 py-10 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2.5 font-mono text-xs text-dim">
          <AvailabilityDot />
          <span>
            © {year} {profile.name}
          </span>
        </div>

        <ul className="flex flex-wrap items-center gap-x-6 gap-y-3">
          {links.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                {...(link.external ? { target: '_blank', rel: 'noreferrer noopener' } : {})}
                className="group inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-widest text-muted transition-colors hover:text-accent"
              >
                {link.label}
                {link.external && <ArrowUpRight />}
              </a>
            </li>
          ))}
        </ul>
      </div>

      {/* Quiet honesty about how the site itself was built — for this audience
          it reads as confidence rather than filler. */}
      <div className="shell border-t border-line py-4 font-mono text-[0.6875rem] text-dim">
        <Link href="/" className="transition-colors hover:text-muted">
          Built with Next.js, Tailwind and too much attention to detail.
        </Link>
      </div>
    </footer>
  )
}
