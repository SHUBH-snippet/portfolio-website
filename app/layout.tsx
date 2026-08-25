import type { Metadata } from 'next'
import { Inter, JetBrains_Mono } from 'next/font/google'
import './globals.css'

import { profile, hero, placeholderFields } from '@/content/profile'
import { experience } from '@/content/experience'
import { SkipLink } from '@/components/layout/SkipLink'
import { Nav } from '@/components/layout/Nav'
import { Footer } from '@/components/layout/Footer'
import { SetupBar } from '@/components/layout/SetupBar'

// next/font downloads and self-hosts at build time: no runtime request to
// Google, and no layout shift because the metrics are known up front.
const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
})

const jetbrains = JetBrains_Mono({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-jetbrains',
})

const description = hero.lead

export const metadata: Metadata = {
  metadataBase: new URL(profile.siteUrl),
  title: {
    default: `${profile.name} — ${profile.role}`,
    template: `%s — ${profile.name}`,
  },
  description,
  openGraph: {
    type: 'website',
    siteName: profile.name,
    title: `${profile.name} — ${profile.role}`,
    description,
    url: '/',
  },
  twitter: { card: 'summary_large_image' },
  robots: { index: true, follow: true },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  // Computed once here rather than inside SetupBar, because the body needs to
  // reserve room for the bar and both answers have to come from the same check.
  const pending = placeholderFields()

  // Person schema. Recruiters' tooling reads this, and it costs nothing.
  //
  // Everything here is derived from content/ rather than retyped, so the
  // structured data cannot drift from the visible page — the failure mode that
  // makes rich results wrong in exactly the way nobody notices.
  //
  // `JSON.stringify` drops undefined values, so the optional branches below
  // simply vanish from the output rather than emitting nulls.
  const [locality, country] = profile.location.split(',').map((part) => part.trim())
  const degree = experience.education[0]

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: profile.name,
    jobTitle: profile.role,
    url: profile.siteUrl,
    email: `mailto:${profile.email}`,
    telephone: profile.phone,
    address: {
      '@type': 'PostalAddress',
      addressLocality: locality,
      addressCountry: country,
    },
    alumniOf: degree && {
      '@type': 'CollegeOrUniversity',
      name: degree.org,
    },
    // Kept to the things the résumé and the case studies actually evidence.
    knowsAbout: [
      'JavaScript',
      'TypeScript',
      'React',
      'Node.js',
      'Express',
      'REST APIs',
      'SQL',
      'PostgreSQL',
      'MongoDB',
      'ServiceNow',
      'C++',
      'Java',
    ],
    sameAs: [profile.github, profile.linkedin],
    seeks: profile.available ? { '@type': 'Demand', name: 'Full-time software engineering roles' } : undefined,
  }

  return (
    // suppressHydrationWarning: the inline script below adds `data-js` to this
    // element before React hydrates, so its attributes legitimately differ from
    // the server markup. This suppresses the warning for <html>'s own attributes
    // only — never its descendants — so a real mismatch deeper down still shows.
    <html
      lang="en"
      className={`${inter.variable} ${jetbrains.variable}`}
      suppressHydrationWarning
    >
      {/* pb-11 clears the fixed setup bar so the footer's last line isn't hidden
          behind it. Nothing to reserve once setup is done and the bar is gone. */}
      <body className={pending.length > 0 ? 'antialiased pb-11' : 'antialiased'}>
        {/* Marks the document as scripted, synchronously, before any content
            below is parsed — so scroll reveals can hide themselves with no
            flash. Deliberately not done from React: an effect runs after paint,
            which would show every section and then hide it again.

            The inverse is the point. If this never runs — scripting off, CSP
            block, bundle failure — `[data-js]` is absent, `.reveal` hides
            nothing, and the page reads in full. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.dataset.js=''" }} />

        <script
          type="application/ld+json"
          // Static, author-controlled object — no user input reaches this.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />

        <SkipLink />
        <Nav />
        <main id="main">{children}</main>
        <Footer />
        <SetupBar fields={pending} />
      </body>
    </html>
  )
}
