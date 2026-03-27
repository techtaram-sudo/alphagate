# ADDENDUM — Section Visibility Feature
# Show/hide any page section from the admin panel (Services + Homepage)

> This addendum extends PHASE-2-DATABASE.md and PHASE-3-ADMIN.md.
> Build this as part of Phase 2 (DB) and Phase 3 (Admin UI).
> Read AGENTS.md first. All standard rules apply.

---

## Overview

Admins can toggle individual page sections on/off from the admin panel.
- Toggling "off" hides the section on the live website instantly
- No code changes, no redeployment needed
- Works for all 16 service page sections AND all 10 homepage sections
- Change takes effect immediately (no cache invalidation needed — pages are Server Components)

---

## DB Addition (add to Phase 2 schema)

Add this model to `prisma/schema.prisma` BEFORE running migrations:

```prisma
model SectionVisibility {
  id        String   @id @default(cuid())
  pageType  PageType
  pageSlug  String   @default("")  // "" for homepage, slug for services
  section   String                  // e.g. "hero", "faq", "pricing"
  isVisible Boolean  @default(true)
  updatedAt DateTime @updatedAt
  updatedBy String?

  @@unique([pageType, pageSlug, section])
  @@map("section_visibility")
}

enum PageType {
  HOME
  SERVICE
}
```

The `@@unique` constraint prevents duplicate records per page+section.
Default is visible — if no record exists, the section shows.

---

## API Route

Create `src/app/api/admin/visibility/route.ts`:

```typescript
import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/lib/auth'
import { prisma } from '@/lib/db'
import { z } from 'zod'

function ok<T>(data: T) {
  return NextResponse.json({ success: true, data })
}
function err(error: string, status = 400) {
  return NextResponse.json({ success: false, error }, { status })
}

const putSchema = z.object({
  pageType: z.enum(['HOME', 'SERVICE']),
  pageSlug: z.string().nullable(),
  section:  z.string().min(1),
  isVisible: z.boolean(),
})

// GET /api/admin/visibility?pageType=SERVICE&slug=blockchain-development
export async function GET(request: NextRequest) {
  const session = await auth()
  if (!session) return err('Unauthorized', 401)

  const { searchParams } = new URL(request.url)
  const pageType = searchParams.get('pageType') as 'HOME' | 'SERVICE' | null
  const slug     = searchParams.get('slug') || ''

  if (!pageType) return err('pageType is required')

  const records = await prisma.sectionVisibility.findMany({
    where: { pageType, pageSlug: slug },
  })

  // Return as flat map: { sectionKey: boolean }
  const map = Object.fromEntries(records.map((r) => [r.section, r.isVisible]))
  return ok(map)
}

// PUT /api/admin/visibility — toggle a single section
export async function PUT(request: NextRequest) {
  const session = await auth()
  if (!session) return err('Unauthorized', 401)

  const body = await request.json()
  const validated = putSchema.safeParse(body)
  if (!validated.success) return err(validated.error.errors[0].message)

  const { pageType, pageSlug, section, isVisible } = validated.data
  const slug = pageSlug || ''

  const record = await prisma.sectionVisibility.upsert({
    where: {
      pageType_pageSlug_section: { pageType, pageSlug: slug, section },
    },
    update: { isVisible, updatedBy: session.user.id },
    create: { pageType, pageSlug: slug, section, isVisible, updatedBy: session.user.id },
  })

  return ok(record)
}
```

---

## Visibility Utility (`src/lib/visibility.ts`)

```typescript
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
```

---

## Service Page — Visibility Integration

Update `src/app/(public)/services/[slug]/page.tsx`:

```typescript
import { getServiceVisibility } from '@/lib/visibility'

export default async function ServicePage({ params }: { params: { slug: string } }) {
  // Add visibility to the parallel data fetch
  const [service, relatedCaseStudies, /* ...other data... */, visibility] = await Promise.all([
    prisma.service.findUnique({ /* ... */ }),
    // ... all other queries ...
    getServiceVisibility(params.slug),     // ← ADD THIS
  ])

  if (!service) notFound()

  return (
    <>
      <JsonLd data={serviceSchema(/* ... */)} />
      {service.faqs.length > 0 && <JsonLd data={faqSchema(service.faqs)} />}
      <JsonLd data={breadcrumbSchema(breadcrumbs)} />

      {/* Each section is conditionally rendered based on visibility flag */}
      {visibility.hero         && <ServiceHero service={service} breadcrumbs={breadcrumbs} />}
      {visibility.whatIs       && service.whatIsContent && <ServiceWhatIs service={service} />}
      {visibility.painPoints   && service.painPoints && <ServicePainPoints painPoints={service.painPoints as any} />}
      {visibility.offerings    && <ServiceOfferings service={service} />}
      {visibility.process      && <ServiceProcess serviceTitle={service.title} />}
      {visibility.whyUs        && service.whyChooseUs && <ServiceWhyUs whyChooseUs={service.whyChooseUs as any} />}
      {visibility.testimonials && serviceTestimonials.length > 0 && <ServiceTestimonials testimonials={serviceTestimonials} />}
      {visibility.trust        && (service.certifications.length > 0 || service.partnerships.length > 0) && (
        <ServiceTrust certifications={service.certifications} partnerships={service.partnerships} />
      )}
      {visibility.caseStudies  && relatedCaseStudies.length > 0 && <ServiceCaseStudies caseStudies={relatedCaseStudies} serviceTitle={service.title} />}
      {visibility.experts      && serviceTeam.length > 0 && <ServiceExperts team={serviceTeam} />}
      {visibility.techStack    && service.techStack && <ServiceTechStack techStack={service.techStack as any} />}
      {visibility.pricing      && service.engagementModels && <ServicePricing engagementModels={service.engagementModels as any} serviceTitle={service.title} />}
      {visibility.faq          && service.faqs.length > 0 && <ServiceFaq faqs={service.faqs} />}
      {visibility.cta          && <ServiceCTA serviceTitle={service.title} />}
      {visibility.related      && related.length > 0 && <ServiceRelated services={related} />}
      {visibility.blogPosts    && relatedPosts.length > 0 && <ServiceBlogPosts posts={relatedPosts} serviceTitle={service.title} />}
    </>
  )
}
```

---

## Homepage — Visibility Integration

Update `src/app/(public)/page.tsx`:

```typescript
import { getHomeVisibility } from '@/lib/visibility'

export default async function HomePage() {
  const [services, featuredCases, testimonials, latestPosts, visibility] = await Promise.all([
    // ... existing queries ...
    getHomeVisibility(),     // ← ADD THIS
  ])

  return (
    <>
      {visibility.hero           && <Hero />}
      {visibility.trustBar       && <TrustBar />}
      {visibility.services       && <ServicesOverview services={services} />}
      {visibility.whyAlphaGate   && <WhyAlphaGate />}
      {visibility.caseStudies    && <FeaturedCaseStudies cases={featuredCases} />}
      {visibility.stats          && <StatsSection />}
      {visibility.testimonials   && <Testimonials testimonials={testimonials} />}
      {visibility.globalPresence && <GlobalPresence />}
      {visibility.blogPosts      && <LatestInsights posts={latestPosts} />}
      {visibility.cta            && <CTASection variant="gradient" title="Ready to Build Something Great?" description="Free consultation. We respond within 24 hours." primaryButton={{ label: 'Get Free Consultation', href: '/contact' }} secondaryButton={{ label: 'View Our Services', href: '/services' }} />}
    </>
  )
}
```

---

## Admin UI Component (`src/components/admin/ui/SectionVisibilityPanel.tsx`)

```tsx
'use client'

import { useState } from 'react'
import { Switch } from '@/components/ui/switch'
import { Label } from '@/components/ui/label'
import { useToast } from '@/components/ui/use-toast'
import { cn } from '@/lib/utils'

interface Section { key: string; label: string }

const SERVICE_SECTIONS: Section[] = [
  { key: 'hero',         label: 'Hero' },
  { key: 'whatIs',       label: 'What Is [Service]' },
  { key: 'painPoints',   label: 'Pain Points' },
  { key: 'offerings',    label: 'Our Services / Offerings' },
  { key: 'process',      label: 'Our Process' },
  { key: 'whyUs',        label: 'Why Choose AlphaGate' },
  { key: 'testimonials', label: 'Client Testimonials' },
  { key: 'trust',        label: 'Certifications & Trust' },
  { key: 'caseStudies',  label: 'Case Studies' },
  { key: 'experts',      label: 'Our Experts' },
  { key: 'techStack',    label: 'Tech Stack' },
  { key: 'pricing',      label: 'Pricing & Engagement Models' },
  { key: 'faq',          label: 'FAQ' },
  { key: 'cta',          label: 'Final CTA' },
  { key: 'related',      label: 'Related Services' },
  { key: 'blogPosts',    label: 'Related Blog Posts' },
]

const HOME_SECTIONS: Section[] = [
  { key: 'hero',           label: 'Hero' },
  { key: 'trustBar',       label: 'Trust Bar (Logo Marquee)' },
  { key: 'services',       label: 'Services Overview' },
  { key: 'whyAlphaGate',   label: 'Why AlphaGate' },
  { key: 'caseStudies',    label: 'Featured Case Studies' },
  { key: 'stats',          label: 'Stats Counter' },
  { key: 'testimonials',   label: 'Testimonials' },
  { key: 'globalPresence', label: 'Global Presence (Offices)' },
  { key: 'blogPosts',      label: 'Latest Blog Posts' },
  { key: 'cta',            label: 'Final CTA' },
]

interface SectionVisibilityPanelProps {
  pageType: 'HOME' | 'SERVICE'
  pageSlug?: string
  initialVisibility: Record<string, boolean>
}

export function SectionVisibilityPanel({
  pageType,
  pageSlug,
  initialVisibility,
}: SectionVisibilityPanelProps) {
  const sections = pageType === 'HOME' ? HOME_SECTIONS : SERVICE_SECTIONS
  const { toast } = useToast()
  const [visibility, setVisibility] = useState<Record<string, boolean>>(initialVisibility)
  const [saving, setSaving] = useState<string | null>(null)

  async function handleToggle(key: string, newValue: boolean) {
    const label = sections.find((s) => s.key === key)?.label ?? key
    setSaving(key)
    setVisibility((prev) => ({ ...prev, [key]: newValue }))  // optimistic

    try {
      const res = await fetch('/api/admin/visibility', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          pageType,
          pageSlug: pageSlug ?? null,
          section: key,
          isVisible: newValue,
        }),
      })

      if (!res.ok) throw new Error()

      toast({
        title: newValue ? `Section shown` : `Section hidden`,
        description: `"${label}" is now ${newValue ? 'visible' : 'hidden'} on the live page.`,
      })
    } catch {
      setVisibility((prev) => ({ ...prev, [key]: !newValue }))  // revert
      toast({
        title: 'Failed to update',
        description: 'Could not save visibility change. Please try again.',
        variant: 'destructive',
      })
    } finally {
      setSaving(null)
    }
  }

  return (
    <div className="bg-[var(--admin-bg-card)] border border-[var(--admin-border-subtle)] rounded-xl overflow-hidden">
      <div className="px-6 py-4 border-b border-[var(--admin-border-subtle)]">
        <h3 className="text-sm font-semibold text-[var(--admin-text)]">
          Page Section Visibility
        </h3>
        <p className="text-xs text-[var(--admin-text-muted)] mt-0.5">
          Changes are instant — no redeploy required.
        </p>
      </div>

      <div className="divide-y divide-[var(--admin-border-subtle)]">
        {sections.map((section) => {
          const isVisible = visibility[section.key] ?? true
          const isSaving  = saving === section.key

          return (
            <div
              key={section.key}
              className={cn(
                'flex items-center justify-between px-6 py-3.5 transition-colors',
                !isVisible && 'opacity-50'
              )}
            >
              <div className="flex items-center gap-3">
                <div className={cn(
                  'w-1.5 h-1.5 rounded-full shrink-0',
                  isVisible ? 'bg-emerald-400' : 'bg-[var(--admin-text-muted)]'
                )} />
                <Label
                  htmlFor={`vis-${section.key}`}
                  className="text-sm text-[var(--admin-text)] cursor-pointer select-none"
                >
                  {section.label}
                </Label>
              </div>
              <Switch
                id={`vis-${section.key}`}
                checked={isVisible}
                disabled={isSaving}
                onCheckedChange={(val) => handleToggle(section.key, val)}
                className="data-[state=checked]:bg-primary-600 shrink-0"
              />
            </div>
          )
        })}
      </div>
    </div>
  )
}
```

---

## Wiring Into Admin Pages

### Service Editor (`/admin/services/[id]/page.tsx`)

The server page must fetch current visibility and pass to the editor:

```typescript
// Server component — fetch visibility alongside service data
const [service, visibility] = await Promise.all([
  prisma.service.findUnique({ where: { id: params.id, deletedAt: null }, include: { subServices: true, faqs: true } }),
  // Fetch visibility from DB using the utility
  getServiceVisibilityForAdmin(service?.slug || ''),  // see note below
])

// Pass to ServiceEditor client component as props
<ServiceEditor service={service} authors={authors} categories={categories} visibility={visibility} />
```

**Note:** Since we can't await service before using its slug, fetch visibility separately in the client or use a two-step fetch. Simplest approach — fetch all service visibility records in the admin page after getting the service:

```typescript
// First get the service
const service = await prisma.service.findUnique({ where: { id: params.id } })
if (!service) notFound()

// Then fetch visibility using the slug
const [authors, categories, visibilityRecords] = await Promise.all([
  prisma.author.findMany({ where: { isActive: true }, select: { id: true, name: true } }),
  prisma.category.findMany({ select: { id: true, name: true } }),
  prisma.sectionVisibility.findMany({ where: { pageType: 'SERVICE', pageSlug: service.slug } }),
])

const visibility = Object.fromEntries(
  SERVICE_SECTION_KEYS.map((k) => [k, true]).concat(
    visibilityRecords.map((r) => [r.section, r.isVisible] as [string, boolean])
  )
)
```

### Service Editor tabs:

```tsx
// In ServiceEditor.tsx (client component)
<Tabs defaultValue="content">
  <TabsList className="mb-8">
    <TabsTrigger value="content">Content</TabsTrigger>
    <TabsTrigger value="seo">SEO</TabsTrigger>
    <TabsTrigger value="layout">Page Layout</TabsTrigger>
  </TabsList>

  <TabsContent value="content">
    {/* existing content fields */}
  </TabsContent>

  <TabsContent value="seo">
    {/* SEO panel */}
  </TabsContent>

  <TabsContent value="layout">
    <SectionVisibilityPanel
      pageType="SERVICE"
      pageSlug={service.slug}
      initialVisibility={visibility}
    />
  </TabsContent>
</Tabs>
```

### Settings Page — Homepage Layout tab:

```typescript
// In /admin/settings/page.tsx server component
// Fetch home visibility alongside other settings
const [settings, homeVisibility] = await Promise.all([
  prisma.setting.findMany(),
  prisma.sectionVisibility.findMany({ where: { pageType: 'HOME', pageSlug: '' } }),
])

const homeVisMap = {
  ...Object.fromEntries(HOME_SECTION_KEYS.map((k) => [k, true])),
  ...Object.fromEntries(homeVisibility.map((r) => [r.section, r.isVisible])),
}
```

```tsx
// In settings page tabs
<TabsTrigger value="homepage">Homepage Layout</TabsTrigger>

<TabsContent value="homepage">
  <div className="max-w-xl">
    <p className="text-sm text-[var(--admin-text-secondary)] mb-6">
      Control which sections appear on the homepage at alphagate.in.
    </p>
    <SectionVisibilityPanel
      pageType="HOME"
      initialVisibility={homeVisMap}
    />
  </div>
</TabsContent>
```

---

## Migration Addition

After adding the new model, run:
```bash
npx prisma migrate dev --name add_section_visibility
npx prisma generate
```

---

## Completion Checklist for This Feature

- [ ] `SectionVisibility` model added to schema
- [ ] `PageType` enum added to schema
- [ ] Migration runs cleanly
- [ ] `src/lib/visibility.ts` created with `getServiceVisibility()` and `getHomeVisibility()`
- [ ] `GET /api/admin/visibility` returns flat visibility map for a page
- [ ] `PUT /api/admin/visibility` upserts a single section record
- [ ] `SectionVisibilityPanel` component renders all 16 service sections with toggles
- [ ] `SectionVisibilityPanel` renders all 10 homepage sections with toggles
- [ ] Toggle calls API optimistically, reverts + shows error toast on failure
- [ ] Success toast shows section name and new state
- [ ] Service editor has "Page Layout" tab with panel
- [ ] Settings page has "Homepage Layout" tab with panel
- [ ] Service pages use `getServiceVisibility()` in data fetch
- [ ] Homepage uses `getHomeVisibility()` in data fetch
- [ ] Hidden sections don't render in HTML (verify in browser DevTools)
- [ ] Unhiding a section instantly restores it on next page load
- [ ] No TypeScript errors
