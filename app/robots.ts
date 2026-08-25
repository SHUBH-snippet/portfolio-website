import type { MetadataRoute } from 'next'
import { profile } from '@/content/profile'

/**
 * robots.txt. Everything is crawlable — this is a portfolio, being indexed is
 * the entire point — and the sitemap is advertised so a crawler finds the case
 * studies without walking links.
 *
 * The sitemap URL is absolute off `profile.siteUrl`, so it stays correct once
 * that TODO is real.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: new URL('/sitemap.xml', profile.siteUrl).href,
  }
}
