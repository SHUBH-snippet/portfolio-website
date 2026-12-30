import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Unbounded } from "next/font/google";
import "./globals.css";
import { config } from "@/data/config";
import SiteFrame from "@/components/site-frame";
import { Providers } from "@/components/providers";

const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const unbounded = Unbounded({ subsets: ["latin"], variable: "--font-display", display: "swap" });

export const viewport: Viewport = { themeColor: "#020817", colorScheme: "dark" };

export const metadata: Metadata = {
  metadataBase: new URL(config.site),
  alternates: { canonical: "/" },
  title: config.title,
  description: config.description.long,
  authors: [{ name: config.author }],
  openGraph: {
    title: config.title,
    description: config.description.short,
    url: config.site,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: config.title,
    description: config.description.short,
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: config.author,
  jobTitle: config.tagline,
  url: config.site,
  email: `mailto:${config.email}`,
  sameAs: [config.social.github, config.social.linkedin],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${unbounded.variable} dark font-sans`}
      suppressHydrationWarning
    >
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <Providers>
          <SiteFrame>{children}</SiteFrame>
        </Providers>
      </body>
    </html>
  );
}
