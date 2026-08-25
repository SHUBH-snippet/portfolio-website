import { assertArchitecture, type Architecture } from '@/lib/diagram'

import { architecture as aiJobPortal } from './ai-job-portal/architecture'
import { architecture as itsmAutomation } from './itsm-automation/architecture'
import { architecture as ecommercePlatform } from './ecommerce-platform/architecture'
import { architecture as expenseTracker } from './expense-tracker/architecture'

/**
 * Explicit slug → architecture map. Static imports rather than a dynamic
 * `import()` by slug: the bundler can see every edge of this graph, so the
 * diagrams are tree-shaken per route and a typo in a slug is a build error
 * instead of a blank section in production.
 *
 * Only ever imported from Server Components. The one architecture a route needs
 * crosses to the client as a serialised prop; the other three never leave the
 * server bundle.
 */
export const architectures: Record<string, Architecture> = {
  'ai-job-portal': aiJobPortal,
  'itsm-automation': itsmAutomation,
  'ecommerce-platform': ecommercePlatform,
  'expense-tracker': expenseTracker,
}

export function getArchitecture(slug: string): Architecture | undefined {
  return architectures[slug]
}

// Runs once, on the server, the first time this module is imported — which
// during `next build` means every diagram is checked before anything renders.
for (const [slug, arch] of Object.entries(architectures)) {
  assertArchitecture(slug, arch)
}
