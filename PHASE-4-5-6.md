# PHASE 4 — Public Frontend
# All public-facing pages, components, and data fetching

> Read AGENTS.md first.
> Prerequisite: Phase 3 complete and approved.
> This phase: Complete public website — all pages, components, animations.
> Do NOT touch admin pages or database schema.
> Stop condition: Checklist complete + build passes. Wait for approval.

---

## 4.0 — Design Rules (Mandatory — Apply to Every Page)

Based on GPT-5.4 frontend design guidelines:

1. **Brand test:** Remove nav — can the page belong to another brand? If yes, fix it.
2. **Full-bleed hero:** Background fills edge-to-edge. No inset or floating hero images.
3. **Hero budget:** First viewport = brand + one H1 + one supporting line + one CTA. Nothing else.
4. **Cards only for interaction:** No decorative cards. Only when the user can interact.
5. **One job per section:** One purpose, one headline, one supporting sentence.
6. **No stock photo backgrounds:** Use CSS gradients + geometric patterns.
7. **Minimum 3 intentional animations per page:** Not decoration — hierarchy.
8. **Typography:** Outfit headings + Source Sans 3 body. Zero exceptions.
9. **Public site is light mode.** Admin is dark.

---

## 4.1 — Public Layout (`src/app/(public)/layout.tsx`)

```typescript
import type { Metadata } from 'next'
import { Navbar } from '@/components/public/layout/Navbar'
import { Footer } from '@/components/public/layout/Footer'
import { JsonLd } from '@/components/shared/JsonLd'
import { Analytics } from '@/components/shared/Analytics'
import { organizationSchema } from '@/lib/seo'

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://alphagate.in'),
  title: {
    template: '%s | AlphaGate',
    default: 'AlphaGate — Blockchain Development, Web3 Marketing & AI Solutions',
  },
  description: 'Full-stack blockchain development, Web3 marketing, SEO, AI/ML, and digital services. 50+ projects delivered from India & USA.',
  robots: {
    index: true, follow: true,
    googleBot: {
      index: true, follow: true,
      'max-image-preview': 'large',  // Critical for Google Discover
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: 'AlphaGate',
    images: [{ url: '/images/og-default.jpg', width: 1200, height: 630 }],
  },
  twitter: { card: 'summary_large_image', site: '@AlphaGateIn' },
  verification: { google: process.env.GOOGLE_SITE_VERIFICATION },
  alternates: {
    types: { 'application/rss+xml': 'https://alphagate.in/blog/feed.xml' },
  },
}

export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <a href="#main-content" className="skip-link">Skip to content</a>
      <JsonLd data={organizationSchema()} />
      <Navbar />
      <main id="main-content">{children}</main>
      <Footer />
      <Analytics gaId={process.env.NEXT_PUBLIC_GA_ID} />
    </>
  )
}
```

---

## 4.2 — Navbar (`src/components/public/layout/Navbar.tsx`)

**Behavior:**
- `sticky top-0 z-50`
- Transparent on hero sections → solid `bg-white/95 backdrop-blur-md shadow-nav` on scroll (>50px)
- Services link shows mega dropdown on desktop hover (150ms open delay)
- Mobile: hamburger → full-screen MobileMenu

**Navigation links:**
```typescript
const navLinks = [
  { label: 'Home', href: '/' },
  {
    label: 'Services', href: '/services',
    children: [
      { label: 'Blockchain Development', href: '/services/blockchain-development', icon: 'Blocks', description: 'DeFi, NFT, smart contracts' },
      { label: 'Web3 Marketing', href: '/services/web3-marketing', icon: 'Megaphone', description: 'ICO, NFT, token campaigns' },
      { label: 'SEO Services', href: '/services/seo', icon: 'Search', description: 'Technical & AI SEO' },
      { label: 'Digital Marketing', href: '/services/digital-marketing', icon: 'TrendingUp', description: 'PPC, social, email' },
      { label: 'Web Development', href: '/services/web-development', icon: 'Code2', description: 'React, Next.js, custom apps' },
      { label: 'Mobile App Dev', href: '/services/mobile-app-development', icon: 'Smartphone', description: 'iOS, Android, React Native' },
      { label: 'AI & ML Development', href: '/services/ai-ml-development', icon: 'Brain', description: 'Custom AI agents & models' },
      { label: 'Whitepaper Writing', href: '/services/whitepaper-writing', icon: 'FileText', description: 'Crypto docs, pitch decks' },
    ],
  },
  { label: 'Case Studies', href: '/case-studies' },
  { label: 'About', href: '/about' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' },
]
```

**Mega dropdown:** White bg, `shadow-card-hover`, `rounded-2xl`, 2-column grid, each item has icon + name + description. Framer Motion: `initial={{ opacity:0, y:-8 }} animate={{ opacity:1, y:0 }}`.

**CTA:** "Get Free Quote" button, primary variant, size sm.

---

## 4.3 — Homepage (`/`)

### Section 1 — Hero (Full-bleed, dark)
```
Background: bg-gradient-to-br from-neutral-950 via-primary-950 to-neutral-900
Height: min-h-[90vh] desktop, min-h-[75vh] mobile
+ dot-grid mesh overlay (CSS only, no images)
+ 2 radial gradient blobs (primary-500/12%, accent-500/8%) positioned absolutely

Content (Hero Budget rule — nothing else in viewport):
  Left 60%:
    Section label: "BLOCKCHAIN · WEB3 · AI" (accent-400, with line)
    H1: "We Build, Launch &\nScale Digital Products" (Outfit 700, text-white)
    Subheading: 2 lines, Source Sans 3, text-neutral-300, max-w-xl
    CTAs: [Get Free Consultation →] [View Our Work] (lg buttons)
    Trust row: "50+ Projects · 8+ Years · India & USA · 24/7 Support"

  Right 40% (hidden mobile):
    Pure CSS/SVG floating tech grid (6×6 rounded squares, primary-500/30)
    Float animation: y ±10px, 5s infinite

Framer Motion: Hero text entrance sequence (stagger in from below)
```

### Section 2 — Trust Bar
`bg-neutral-50 py-8 border-y border-neutral-200`
Logo marquee (CSS animation), 8 placeholder technology logos.

### Section 3 — Services
`bg-white` + 8 ServiceCards in 4-col grid. StaggerChildren animation.

### Section 4 — Why AlphaGate
`bg-neutral-50` + 3 feature columns (NO cards — plain icon+title+text)

### Section 5 — Featured Case Studies
`bg-white` + 3 CaseStudyCards (from DB, `isFeatured: true`, fallback to latest 3)

### Section 6 — Stats
`bg-neutral-900 py-16` + 4 StatCounters (count-up on scroll into view)

### Section 7 — Testimonials
`bg-neutral-50` + 3 TestimonialCards (from DB, `isFeatured: true`)

### Section 8 — Global Presence
`bg-white` + 2-column grid (India HQ + USA office cards with address info)

### Section 9 — Latest Blog Posts
`bg-neutral-50` + 3 BlogPreviewCards (latest 3 published posts from DB)

### Section 10 — CTA
`CTASection variant="gradient"` — "Ready to Build Something Great?"

**Data fetching** (all server-side):
```typescript
const [services, featuredCases, testimonials, latestPosts] = await Promise.all([
  prisma.service.findMany({ where: { deletedAt: null, status: 'PUBLISHED' }, orderBy: { displayOrder: 'asc' } }),
  prisma.caseStudy.findMany({ where: { deletedAt: null, status: 'PUBLISHED', isFeatured: true }, take: 3 }),
  prisma.testimonial.findMany({ where: { isActive: true, isFeatured: true }, take: 3, orderBy: { displayOrder: 'asc' } }),
  prisma.post.findMany({ where: { deletedAt: null, status: 'PUBLISHED' }, orderBy: { publishedAt: 'desc' }, take: 3, include: { author: { select: { name: true, avatar: true } }, category: { select: { name: true } } } }),
])
```

**Empty state handling:** Every section must handle empty DB gracefully — show fallback content, never crash.

---

## 4.4 — Service Pages

All 8 service pages use dynamic route `[slug]/page.tsx`.

```typescript
// src/app/(public)/services/[slug]/page.tsx
export default async function ServicePage({ params }: { params: { slug: string } }) {
  const service = await prisma.service.findUnique({
    where: { slug: params.slug, deletedAt: null },
    include: { subServices: true, faqs: { orderBy: { order: 'asc' } } },
  })
  if (!service) notFound()
  // ... render ServicePageTemplate
}

export async function generateStaticParams() {
  const services = await prisma.service.findMany({ select: { slug: true } })
  return services.map((s) => ({ slug: s.slug }))
}
```

**Service page sections:**
1. Hero (service-specific, bg-neutral-50, breadcrumb)
2. What We Offer (description + capability grid)
3. Sub-services grid (if subServices.length > 0)
4. Our Process (5 ProcessSteps)
5. Tech Stack (TechStackGrid from DB)
6. Case Study snapshots (related by serviceId)
7. FAQ Accordion (from DB faqs)
8. CTA (variant="dark")
9. Related Services (3 cards)

---

## 4.5 — Blog Pages

### Blog listing with pagination + category filter
```typescript
// Fetch with URL search params
const page = parseInt(searchParams.page || '1')
const category = searchParams.category
const posts = await prisma.post.findMany({
  where: { deletedAt: null, status: 'PUBLISHED', ...(category && { category: { slug: category } }) },
  orderBy: { publishedAt: 'desc' },
  take: 9,
  skip: (page - 1) * 9,
  include: { author: { select: { name: true, avatar: true } }, category: { select: { name: true, slug: true } } },
})
```

### Blog post page
```typescript
// Full post with Article schema + related posts + author card
const post = await prisma.post.findUnique({
  where: { slug, deletedAt: null, status: 'PUBLISHED' },
  include: { author: true, category: true },
})
if (!post) notFound()
```

Content layout: 70% article content + 30% sticky sidebar (ToC, author card, related posts, newsletter).

Render Tiptap JSON to HTML via `RichTextRenderer` component.

---

## 4.6 — All Other Pages

**About:** Hero + story + stats + leadership team + values + offices + CTA
- Fetch team from `prisma.teamMember.findMany({ where: { deletedAt: null, isActive: true }, orderBy: { displayOrder: 'asc' } })`

**Case Studies listing:** Hero + filter by category + grid + pagination
- Fetch with category filter from URL params

**Case Study detail:** Full layout with challenge/solution/results (Tiptap) + metrics + gallery + testimonial

**Contact:** Hero + ContactForm + contact info card + FAQ accordion

**Careers:** Hero + open positions list + "Don't see your role?" section
- Fetch from `prisma.career.findMany({ where: { deletedAt: null, status: 'OPEN' } })`

**Authors:** Author profile with bio + all posts by that author

**CMS Pages (`[...slug]`):** Fetch from `prisma.page.findFirst({ where: { path: '/' + slug.join('/'), status: 'PUBLISHED' } })` — render content via RichTextRenderer

---

## 4.7 — All Public UI Components to Build

### `src/components/public/ui/Button.tsx`
Variants: primary, secondary, outline, ghost, dark
Sizes: sm (h-9), md (h-11), lg (h-[52px])
Props: variant, size, href, icon, iconRight, fullWidth, loading, disabled

### `src/components/public/ui/SectionHeading.tsx`
Props: label (uppercase tag with line), title (H2), description, align (left/center), dark (for dark bg)

### `src/components/public/ui/ServiceCard.tsx`
Icon in 56px square (primary-50 bg → primary-600 on hover), title, description, "Learn More →"

### `src/components/public/ui/CaseStudyCard.tsx`
16:10 image with dark gradient overlay, category badge on image, H4 title, description, metric in accent color. Hover: translate-y-[-4px] + shadow-card-hover.

### `src/components/public/ui/TestimonialCard.tsx`
Large open-quote (64px, primary-200), italic quote, avatar + name + role, optional star rating.

### `src/components/public/ui/StatCounter.tsx`
Count-up animation via Framer Motion useInView + useMotionValue. Value, suffix, label.

### `src/components/public/ui/Accordion.tsx`
Single open at a time. Plus → X icon (rotates 45deg). Framer Motion AnimatePresence for height.

### `src/components/public/ui/ProcessStep.tsx`
Horizontal on desktop (4-5 steps, dashed line between circles), vertical on mobile. Step number in 48px primary-600 circle.

### `src/components/public/ui/TechStackGrid.tsx`
Pills: `px-4 py-2 rounded-lg bg-neutral-100 border border-neutral-200 text-sm font-medium`. Hover: primary-50 bg.

### `src/components/public/ui/ContactForm.tsx`
Fields: name, email, phone, company, service (Select), budget (Select), message.
React Hook Form + Zod. POST to /api/contact. Success state + error state.

### Animations (`src/components/public/animations/`)
- `FadeIn.tsx` — direction (up/down/left/right/none), delay, duration, triggerOnce
- `StaggerChildren.tsx` — staggerDelay prop, motion container
- `CountUp.tsx` — from 0 to value, triggered by useInView

---

## 4.8 — Phase 4 Completion Checklist

- [ ] Public layout with Navbar + Footer renders on all pages
- [ ] Navbar: transparent on hero, solid on scroll, mega dropdown works, mobile menu works
- [ ] Homepage: all 10 sections, data fetched from DB, empty states handled
- [ ] All 8 service pages render dynamically from DB (`generateStaticParams`)
- [ ] Blog listing with pagination and category filter
- [ ] Blog post with Tiptap content rendered, author byline, reading time
- [ ] Case studies listing with category filter
- [ ] Case study detail with all sections
- [ ] About page with team from DB
- [ ] Contact page with form that submits to API
- [ ] Careers page with open positions from DB
- [ ] Author profile pages with their posts
- [ ] CMS catch-all pages render from DB
- [ ] All pages handle empty DB gracefully (never crash)
- [ ] All images use `next/image` with `width`, `height`, `sizes`
- [ ] All pages responsive: 375px, 768px, 1024px, 1280px
- [ ] No horizontal scroll at any breakpoint
- [ ] `npm run build` — zero errors
- [ ] `npm run lint` — zero errors

---
---

# PHASE 5 — SEO & AI Search Optimization
# Traditional SEO + Generative Engine Optimization (GEO)

> Read AGENTS.md first.
> Prerequisite: Phase 4 complete and approved.
> This phase: All SEO technical elements for Google, Bing, and AI search platforms.
> Stop condition: Checklist complete + build passes. Wait for approval.

---

## 5.1 — Sitemap (`src/app/sitemap.ts`)

```typescript
import { MetadataRoute } from 'next'
import { prisma } from '@/lib/db'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = 'https://alphagate.in'

  const staticPages: MetadataRoute.Sitemap = [
    { url: base,                    lastModified: new Date(), changeFrequency: 'weekly',  priority: 1.0 },
    { url: `${base}/about`,         lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${base}/services`,      lastModified: new Date(), changeFrequency: 'monthly', priority: 0.9 },
    { url: `${base}/case-studies`,  lastModified: new Date(), changeFrequency: 'weekly',  priority: 0.8 },
    { url: `${base}/blog`,          lastModified: new Date(), changeFrequency: 'daily',   priority: 0.9 },
    { url: `${base}/contact`,       lastModified: new Date(), changeFrequency: 'yearly',  priority: 0.7 },
    { url: `${base}/careers`,       lastModified: new Date(), changeFrequency: 'weekly',  priority: 0.6 },
  ]

  const servicePages = [
    'blockchain-development','web3-marketing','seo','digital-marketing',
    'web-development','mobile-app-development','ai-ml-development','whitepaper-writing',
  ].map((slug) => ({
    url: `${base}/services/${slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.85,
  }))

  const [posts, caseStudies, authors] = await Promise.all([
    prisma.post.findMany({ where: { status: 'PUBLISHED', deletedAt: null }, select: { slug: true, updatedAt: true } }),
    prisma.caseStudy.findMany({ where: { status: 'PUBLISHED', deletedAt: null }, select: { slug: true, updatedAt: true } }),
    prisma.author.findMany({ where: { isActive: true, deletedAt: null }, select: { slug: true, updatedAt: true } }),
  ])

  return [
    ...staticPages,
    ...servicePages,
    ...posts.map((p) => ({ url: `${base}/blog/${p.slug}`, lastModified: p.updatedAt, changeFrequency: 'monthly' as const, priority: 0.7 })),
    ...caseStudies.map((c) => ({ url: `${base}/case-studies/${c.slug}`, lastModified: c.updatedAt, changeFrequency: 'monthly' as const, priority: 0.75 })),
    ...authors.map((a) => ({ url: `${base}/authors/${a.slug}`, lastModified: a.updatedAt, changeFrequency: 'monthly' as const, priority: 0.5 })),
  ]
}
```

---

## 5.2 — Robots.txt (`src/app/robots.ts`)

```typescript
import { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: 'GPTBot',        allow: '/', disallow: ['/admin/', '/api/admin/'] },
      { userAgent: 'ClaudeBot',     allow: '/', disallow: ['/admin/', '/api/admin/'] },
      { userAgent: 'PerplexityBot', allow: '/', disallow: ['/admin/', '/api/admin/'] },
      { userAgent: 'Googlebot',     allow: '/', disallow: ['/admin/', '/api/admin/'] },
      { userAgent: '*',             allow: '/', disallow: ['/admin/', '/api/admin/', '/api/auth/'] },
    ],
    sitemap: 'https://alphagate.in/sitemap.xml',
  }
}
```

---

## 5.3 — Structured Data (`src/lib/seo.ts`)

```typescript
const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://alphagate.in'

export function organizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${BASE_URL}/#organization`,
    name: 'AlphaGate',
    url: BASE_URL,
    logo: { '@type': 'ImageObject', url: `${BASE_URL}/images/logo.png` },
    description: 'Full-stack blockchain development, Web3 marketing, SEO, AI/ML, and digital services.',
    foundingDate: '2018',
    email: 'info@alphagate.in',
    telephone: '+91-9521389201',
    address: [
      { '@type': 'PostalAddress', streetAddress: '113, Chandra Plaza, Mewar Circle Shobhagpura', addressLocality: 'Udaipur', addressRegion: 'Rajasthan', postalCode: '313001', addressCountry: 'IN' },
      { '@type': 'PostalAddress', streetAddress: '56 Newark St', addressLocality: 'Hoboken', addressRegion: 'NJ', postalCode: '07030', addressCountry: 'US' },
    ],
    sameAs: ['https://www.linkedin.com/company/alphagate', 'https://twitter.com/AlphaGateIn'],
    knowsAbout: ['Blockchain Development', 'Web3 Marketing', 'Smart Contracts', 'DeFi', 'NFT', 'AI Development', 'SEO'],
  }
}

export function serviceSchema(name: string, description: string, url: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name, description, url,
    provider: { '@type': 'Organization', '@id': `${BASE_URL}/#organization` },
    areaServed: 'Worldwide',
    serviceType: name,
    offers: { '@type': 'Offer', availability: 'https://schema.org/InStock', url: `${url}#contact` },
  }
}

export function articleSchema(post: {
  title: string, slug: string, excerpt: string | null,
  publishedAt: Date | null, updatedAt: Date,
  author: { name: string, slug: string },
  featuredImage: string | null,
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.excerpt,
    url: `${BASE_URL}/blog/${post.slug}`,
    image: post.featuredImage ? [post.featuredImage] : [`${BASE_URL}/images/og-default.jpg`],
    datePublished: post.publishedAt?.toISOString(),
    dateModified: post.updatedAt.toISOString(),
    author: { '@type': 'Person', name: post.author.name, url: `${BASE_URL}/authors/${post.author.slug}` },
    publisher: { '@type': 'Organization', '@id': `${BASE_URL}/#organization` },
    mainEntityOfPage: `${BASE_URL}/blog/${post.slug}`,
    inLanguage: 'en-US',
  }
}

export function faqSchema(faqs: { question: string; answer: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: { '@type': 'Answer', text: faq.answer },
    })),
  }
}

export function breadcrumbSchema(items: { label: string; href?: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items
      .filter((item) => item.href)
      .map((item, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: item.label,
        item: `${BASE_URL}${item.href}`,
      })),
  }
}

export function personSchema(author: {
  name: string, slug: string, bio: string | null,
  jobTitle: string | null, avatar: string | null,
  linkedinUrl: string | null, twitterUrl: string | null,
  expertise: string[],
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: author.name,
    url: `${BASE_URL}/authors/${author.slug}`,
    jobTitle: author.jobTitle,
    description: author.bio,
    image: author.avatar,
    worksFor: { '@type': 'Organization', '@id': `${BASE_URL}/#organization` },
    sameAs: [author.linkedinUrl, author.twitterUrl].filter(Boolean),
    knowsAbout: author.expertise,
  }
}

export function localBusinessSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': `${BASE_URL}/#localbusiness`,
    name: 'AlphaGate',
    url: BASE_URL,
    telephone: '+91-9521389201',
    email: 'info@alphagate.in',
    address: { '@type': 'PostalAddress', streetAddress: '113, Chandra Plaza', addressLocality: 'Udaipur', addressRegion: 'Rajasthan', postalCode: '313001', addressCountry: 'IN' },
    geo: { '@type': 'GeoCoordinates', latitude: 24.5854, longitude: 73.7125 },
    openingHoursSpecification: { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'], opens: '09:00', closes: '18:00' },
  }
}
```

---

## 5.4 — RSS Feed (`src/app/blog/feed.xml/route.ts`)

```typescript
import { prisma } from '@/lib/db'

export async function GET() {
  const posts = await prisma.post.findMany({
    where: { status: 'PUBLISHED', deletedAt: null },
    orderBy: { publishedAt: 'desc' },
    take: 20,
    include: { author: { select: { name: true } }, category: { select: { name: true } } },
  })

  const rss = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>AlphaGate Blog — Blockchain, Web3 &amp; AI Insights</title>
    <link>https://alphagate.in/blog</link>
    <description>Expert perspectives on blockchain development, Web3 marketing, AI, and digital growth.</description>
    <language>en-US</language>
    <atom:link href="https://alphagate.in/blog/feed.xml" rel="self" type="application/rss+xml"/>
    ${posts.map((p) => `
    <item>
      <title><![CDATA[${p.title}]]></title>
      <link>https://alphagate.in/blog/${p.slug}</link>
      <guid isPermaLink="true">https://alphagate.in/blog/${p.slug}</guid>
      <pubDate>${p.publishedAt?.toUTCString()}</pubDate>
      <author>info@alphagate.in (${p.author.name})</author>
      <category><![CDATA[${p.category?.name || 'General'}]]></category>
      <description><![CDATA[${p.excerpt || ''}]]></description>
      ${p.featuredImage ? `<enclosure url="${p.featuredImage}" type="image/jpeg"/>` : ''}
    </item>`).join('')}
  </channel>
</rss>`

  return new Response(rss, {
    headers: { 'Content-Type': 'application/xml', 'Cache-Control': 'public, max-age=3600' },
  })
}
```

---

## 5.5 — Dynamic OG Images (`src/app/api/og/route.tsx`)

```typescript
import { ImageResponse } from '@vercel/og'
import { NextRequest } from 'next/server'

export const runtime = 'edge'

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const title = searchParams.get('title') || 'AlphaGate'
  const subtitle = searchParams.get('subtitle') || 'Blockchain · Web3 · AI'

  return new ImageResponse(
    <div style={{ width: 1200, height: 630, display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: 80, background: 'linear-gradient(135deg, #0c1452 0%, #182a8f 50%, #0f172a 100%)' }}>
      <div style={{ color: '#06b6d4', fontSize: 18, marginBottom: 16, fontFamily: 'sans-serif' }}>{subtitle}</div>
      <div style={{ color: 'white', fontSize: 52, fontWeight: 700, lineHeight: 1.1, maxWidth: 900, fontFamily: 'sans-serif' }}>{title}</div>
      <div style={{ color: 'white', fontSize: 24, marginTop: 48, display: 'flex', alignItems: 'center', gap: 12, fontFamily: 'sans-serif' }}>
        <div style={{ background: '#1a44f5', borderRadius: 8, padding: '8px 16px', fontWeight: 700 }}>α</div>
        AlphaGate
      </div>
    </div>,
    { width: 1200, height: 630 }
  )
}
```

---

## 5.6 — llms.txt Files

Create `public/llms.txt`:
```
# AlphaGate
> AlphaGate is a full-stack blockchain development, Web3 marketing, and IT services company with offices in Udaipur, India and Hoboken, NJ, USA.

AlphaGate specializes in building and marketing digital products for the blockchain and Web3 ecosystem, as well as providing IT and digital services to clients worldwide.

## Services
- Blockchain Development: DeFi protocols, NFT marketplaces, crypto exchanges, smart contracts, token development
- Web3 Marketing: ICO marketing, NFT campaigns, token marketing, crypto PR, community management
- SEO Services: Technical SEO, AI/GEO optimization, local SEO, content strategy
- Digital Marketing: PPC, social media, content marketing, email marketing
- Web Development: React/Next.js, e-commerce, custom web apps, API development
- Mobile App Development: iOS, Android, React Native, Flutter
- AI & ML Development: Custom AI agents, ML models, data annotation, AI integration
- Whitepaper Writing: Crypto whitepapers, pitch decks, litepapers, technical docs

## Company
- Founded: 2018 | Team: 30+ | Projects: 50+ | Countries: 15+
- India HQ: 113, Chandra Plaza, Mewar Circle Shobhagpura, Udaipur, Rajasthan 313001
- USA Office: 56 Newark St, Hoboken, New Jersey 07030
- Contact: info@alphagate.in | +91 9521389201

## Key URLs
- /services/blockchain-development — Blockchain development
- /services/web3-marketing — Web3 marketing
- /blog — Insights and articles
- /contact — Project inquiry
- /llms-full.txt — Extended AI context
```

---

## 5.7 — Per-Page SEO (generateMetadata Pattern)

Apply on all dynamic pages. Example for blog post:
```typescript
export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const post = await prisma.post.findUnique({ where: { slug: params.slug, status: 'PUBLISHED' }, include: { author: true } })
  if (!post) return { title: 'Not Found' }

  const ogImage = post.ogImage || post.featuredImage
    ? `/api/og?title=${encodeURIComponent(post.ogTitle || post.title)}&subtitle=${encodeURIComponent(post.category?.name || 'Blog')}`
    : '/images/og-default.jpg'

  return {
    title: post.metaTitle || post.title,
    description: post.metaDescription || post.excerpt || '',
    alternates: { canonical: `https://alphagate.in/blog/${post.slug}` },
    openGraph: {
      title: post.ogTitle || post.metaTitle || post.title,  // ogTitle can be different — for Discover
      description: post.metaDescription || post.excerpt || '',
      type: 'article',
      publishedTime: post.publishedAt?.toISOString(),
      modifiedTime: post.updatedAt.toISOString(),
      authors: [`https://alphagate.in/authors/${post.author.slug}`],
      images: [{ url: ogImage, width: 1200, height: 630 }],
    },
  }
}
```

---

## 5.8 — Phase 5 Completion Checklist

- [ ] `/sitemap.xml` — dynamic, all pages including published posts, case studies, authors
- [ ] `/robots.txt` — GPTBot, ClaudeBot, PerplexityBot all explicitly allowed
- [ ] `/blog/feed.xml` — valid RSS with enclosure (image) tags
- [ ] `/llms.txt` — at public root
- [ ] `/api/og` — OG image API working (test: /api/og?title=Test)
- [ ] Organization schema in public layout
- [ ] Article schema on all blog post pages
- [ ] Service schema on all 8 service pages
- [ ] FAQ schema on service pages (using DB faq data)
- [ ] BreadcrumbList schema on all pages with breadcrumbs
- [ ] LocalBusiness schema on contact and about pages
- [ ] Person schema on all author pages
- [ ] `generateMetadata` on all dynamic pages (blog, case studies, services, authors)
- [ ] `og:title` field separate from `<title>` on all dynamic pages
- [ ] `max-image-preview:large` in root layout robots metadata
- [ ] RSS autodiscovery link in public layout head
- [ ] `npm run build` — zero errors

---
---

# PHASE 6 — Vercel Deployment
# Production setup for Vercel + Neon PostgreSQL

> Read AGENTS.md first.
> Prerequisite: All phases 1-5 complete and approved.
> This phase: Production deployment, environment setup, performance verification.

---

## 6.1 — Neon Database Setup

1. Go to https://neon.tech → Create account → New project → Name: "alphagate"
2. Copy both connection strings:
   - **DATABASE_URL** — pooled connection (for app)
   - **DIRECT_URL** — direct connection (for migrations)
3. Add both to `.env.local`

Run production migration:
```bash
npx prisma migrate deploy
npx prisma db seed
```

---

## 6.2 — Vercel Setup

1. Push repo to GitHub
2. Go to https://vercel.com → Import project → Select repo
3. Framework: Next.js (auto-detected)
4. Root directory: `/` (leave default)

**Add all environment variables in Vercel dashboard:**
```
DATABASE_URL          = [Neon pooled URL]
DIRECT_URL            = [Neon direct URL]
NEXTAUTH_URL          = https://alphagate.in
NEXTAUTH_SECRET       = [generate: openssl rand -base64 32]
UPLOADTHING_SECRET    = [from uploadthing.com]
UPLOADTHING_APP_ID    = [from uploadthing.com]
RESEND_API_KEY        = [from resend.com]
CONTACT_FROM_EMAIL    = noreply@alphagate.in
CONTACT_TO_EMAIL      = info@alphagate.in
NEXT_PUBLIC_SITE_URL  = https://alphagate.in
NEXT_PUBLIC_SITE_NAME = AlphaGate
GOOGLE_SITE_VERIFICATION = [from Google Search Console]
```

---

## 6.3 — Vercel.json (optional but recommended)

Create `vercel.json` at root:
```json
{
  "buildCommand": "prisma generate && next build",
  "functions": {
    "src/app/api/og/route.tsx": { "runtime": "edge" }
  }
}
```

The `prisma generate` in buildCommand ensures Vercel generates the Prisma client on every deploy.

---

## 6.4 — Custom Domain

In Vercel → Project → Settings → Domains:
1. Add `alphagate.in`
2. Add `www.alphagate.in` (auto-redirects to apex via next.config.ts)
3. Update DNS at your registrar per Vercel's instructions

---

## 6.5 — Post-Deploy Checklist

- [ ] Site loads at https://alphagate.in
- [ ] https://www.alphagate.in redirects to https://alphagate.in
- [ ] Admin login works at /admin/login
- [ ] All 8 service pages load
- [ ] Blog listing loads (empty state if no posts)
- [ ] Contact form submits and sends email
- [ ] File upload works in admin media library
- [ ] /sitemap.xml is valid XML
- [ ] /robots.txt is correct
- [ ] /llms.txt is accessible
- [ ] /api/og?title=Test returns an image
- [ ] Google Search Console: submit sitemap
- [ ] Verify Core Web Vitals in Vercel Analytics
- [ ] Check Lighthouse score: target 90+ on all pages
