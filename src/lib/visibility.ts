import { prisma } from './db'

export type VisibilityMap = Record<string, boolean>

// All section keys — default ALL to true (visible)
export const SERVICE_SECTION_KEYS = [
  'hero', 'whatIs', 'painPoints', 'offerings', 'process',
  'whyUs', 'testimonials', 'trust', 'caseStudies', 'experts',
  'techStack', 'pricing', 'faq', 'cta', 'related', 'blogPosts',
] as const

export const HOME_SECTION_KEYS = [
  'hero', 'trustBar', 'services', 'whyAlphaGate', 'caseStudies',
  'stats', 'testimonials', 'globalPresence', 'blogPosts', 'cta',
] as const

export async function getServiceVisibility(slug: string): Promise<VisibilityMap> {
  const records = await prisma.sectionVisibility.findMany({
    where: { pageType: 'SERVICE', pageSlug: slug },
  })
  const defaults = Object.fromEntries(SERVICE_SECTION_KEYS.map((k) => [k, true]))
  const overrides = Object.fromEntries(records.map((r) => [r.section, r.isVisible]))
  return { ...defaults, ...overrides }
}

export async function getHomeVisibility(): Promise<VisibilityMap> {
  const records = await prisma.sectionVisibility.findMany({
    where: { pageType: 'HOME', pageSlug: '' },
  })
  const defaults = Object.fromEntries(HOME_SECTION_KEYS.map((k) => [k, true]))
  const overrides = Object.fromEntries(records.map((r) => [r.section, r.isVisible]))
  return { ...defaults, ...overrides }
}
