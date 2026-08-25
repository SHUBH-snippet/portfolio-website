import { stat } from 'node:fs/promises'
import path from 'node:path'
import type { MetadataRoute } from 'next'
import { profile } from '@/content/profile'
import { projects } from '@/content/work/projects'

/**
 * Sitemap.
 *
 * `lastModified` comes from each case study's MDX file rather than from
 * `new Date()`. A build-time timestamp claims every page changed every time the
 * site is deployed, which is exactly the signal crawlers learn to ignore. The
 * home page inherits the newest case-study date, since that is genuinely the
 * last time its content changed.
 *
 * URLs are absolute because the sitemap spec requires it — they come from
 * `profile.siteUrl`, so this is one more thing that corrects itself when that
 * TODO is filled in.
 */

const WORK_DIR = path.join(process.cwd(), 'content', 'work')

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const studies = await Promise.all(
    projects.map(async (project) => ({
      url: absolute(`/work/${project.slug}`),
      lastModified: await lastModified(project.slug),
      changeFrequency: 'yearly' as const,
      priority: 0.8,
    })),
  )

  const newest = studies.reduce<Date | undefined>((latest, entry) => {
    if (!entry.lastModified) return latest
    return !latest || entry.lastModified > latest ? entry.lastModified : latest
  }, undefined)

  return [
    {
      url: absolute('/'),
      lastModified: newest,
      changeFrequency: 'monthly',
      priority: 1,
    },
    ...studies,
  ]
}

function absolute(pathname: string): string {
  return new URL(pathname, profile.siteUrl).href
}

/**
 * Undefined rather than a guess when the file can't be stat'd — an omitted
 * `lastModified` is valid, and a wrong one is worse than none.
 */
async function lastModified(slug: string): Promise<Date | undefined> {
  try {
    const { mtime } = await stat(path.join(WORK_DIR, slug, 'index.mdx'))
    return mtime
  } catch {
    return undefined
  }
}
