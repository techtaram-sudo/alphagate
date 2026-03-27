# PHASE 2 — Database, Auth & API Layer
# Prisma + PostgreSQL (Neon) + NextAuth v5

> Read AGENTS.md first.
> Prerequisite: Phase 1 complete and approved.
> This phase: Complete Prisma schema, NextAuth, all API routes, seed data.
> Stop condition: Checklist complete + build passes. Wait for approval.

---

## 2.1 — Complete Prisma Schema

This schema replicates everything that was in Payload CMS + adds missing features.
Replace the entire content of `prisma/schema.prisma`:

```prisma
generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider  = "postgresql"
  url       = env("DATABASE_URL")
  directUrl = env("DIRECT_URL")
}

// ═══════════════════════════════════════════
// AUTH (NextAuth v5 adapter tables)
// ═══════════════════════════════════════════

model User {
  id            String    @id @default(cuid())
  name          String?
  email         String    @unique
  emailVerified DateTime?
  image         String?
  password      String?             // bcrypt hash — null for OAuth
  role          UserRole  @default(EDITOR)
  isActive      Boolean   @default(true)
  lastLoginAt   DateTime?
  createdAt     DateTime  @default(now())
  updatedAt     DateTime  @updatedAt

  accounts Account[]
  sessions Session[]

  @@map("users")
}

model Account {
  id                String  @id @default(cuid())
  userId            String
  type              String
  provider          String
  providerAccountId String
  refresh_token     String? @db.Text
  access_token      String? @db.Text
  expires_at        Int?
  token_type        String?
  scope             String?
  id_token          String? @db.Text
  session_state     String?
  user              User    @relation(fields: [userId], references: [id], onDelete: Cascade)

  @@unique([provider, providerAccountId])
  @@map("accounts")
}

model Session {
  id           String   @id @default(cuid())
  sessionToken String   @unique
  userId       String
  expires      DateTime
  user         User     @relation(fields: [userId], references: [id], onDelete: Cascade)

  @@map("sessions")
}

model VerificationToken {
  identifier String
  token      String   @unique
  expires    DateTime

  @@unique([identifier, token])
  @@map("verification_tokens")
}

// ═══════════════════════════════════════════
// AUTHORS
// ═══════════════════════════════════════════

model Author {
  id          String    @id @default(cuid())
  name        String
  slug        String    @unique
  email       String?   @unique
  role        String?               // "Content Writer", "SEO Specialist", etc.
  bio         String?   @db.Text    // Plain text bio excerpt
  bioRich     String?   @db.Text    // Tiptap JSON for full bio page
  avatar      String?               // UploadThing URL
  linkedinUrl String?
  twitterUrl  String?
  githubUrl   String?
  websiteUrl  String?
  expertise   String[]             // ["Blockchain", "DeFi", "Web3 Marketing"]
  isActive    Boolean   @default(true)
  // SEO
  metaTitle       String?
  metaDescription String?
  ogImage         String?
  customSchema    String? @db.Text  // Custom JSON-LD
  createdAt   DateTime  @default(now())
  updatedAt   DateTime  @updatedAt
  deletedAt   DateTime?

  posts Post[]

  @@map("authors")
}

// ═══════════════════════════════════════════
// CATEGORIES
// ═══════════════════════════════════════════

model Category {
  id          String  @id @default(cuid())
  name        String
  slug        String  @unique
  description String?
  // SEO
  metaTitle       String?
  metaDescription String?
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt

  posts       Post[]
  caseStudies CaseStudy[]

  @@map("categories")
}

// ═══════════════════════════════════════════
// POSTS (Blog)
// ═══════════════════════════════════════════

model Post {
  id             String        @id @default(cuid())
  title          String
  slug           String        @unique
  excerpt        String?       @db.Text
  content        String        @db.Text   // Tiptap JSON stored as string
  featuredImage  String?                  // UploadThing URL
  imageAlt       String?
  readTime       Int?                     // minutes (auto-calculated)
  tags           String[]
  status         ContentStatus @default(DRAFT)
  publishedAt    DateTime?
  // SEO
  metaTitle       String?      // 60 char limit
  metaDescription String?      // 160 char limit
  ogTitle         String?      // Can differ from title for Discover optimization
  ogImage         String?
  customCode      String? @db.Text   // Custom HTML in <head>
  customSchema    String? @db.Text   // Custom JSON-LD
  // Relations
  authorId    String
  author      Author    @relation(fields: [authorId], references: [id])
  categoryId  String?
  category    Category? @relation(fields: [categoryId], references: [id])
  // Timestamps
  createdAt   DateTime  @default(now())
  updatedAt   DateTime  @updatedAt
  deletedAt   DateTime?

  @@index([status, publishedAt])
  @@index([slug])
  @@index([authorId])
  @@map("posts")
}

// ═══════════════════════════════════════════
// PAGES (CMS-managed static pages)
// ═══════════════════════════════════════════

model Page {
  id            String        @id @default(cuid())
  title         String
  slug          String        @unique  // URL path, e.g. "privacy-policy"
  path          String        @unique  // Full path, e.g. "/privacy-policy"
  excerpt       String?       @db.Text
  content       String?       @db.Text // Tiptap JSON
  featuredImage String?
  status        ContentStatus @default(DRAFT)
  // SEO
  metaTitle       String?
  metaDescription String?
  ogTitle         String?
  ogImage         String?
  customCode      String? @db.Text
  customSchema    String? @db.Text
  // Timestamps
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
  deletedAt   DateTime?

  @@index([path])
  @@map("pages")
}

// ═══════════════════════════════════════════
// SERVICES
// ═══════════════════════════════════════════

model Service {
  id               String        @id @default(cuid())
  title            String
  slug             String        @unique
  icon             String?                  // Lucide icon name
  categoryLabel    String?                  // "Development Services", etc.
  shortDescription String?       @db.Text   // 1-2 lines for cards
  description      String?       @db.Text   // Tiptap JSON for full description
  contentHeading   String?                  // "What We Offer" override
  projectsCount    Int?                     // "32+ projects" display
  capabilities     Json?                    // [{title, description}]
  keyCapabilities  String[]                 // Short bullet list for cards
  techStack        Json?                    // [{category, items: string[]}]
  relatedSlugs     String[]                 // Related service slugs
  status           ContentStatus @default(PUBLISHED)
  displayOrder     Int           @default(0)
  // SEO
  metaTitle       String?
  metaDescription String?
  ogTitle         String?
  ogImage         String?
  customSchema    String? @db.Text
  // Relations
  subServices  SubService[]
  faqs         ServiceFaq[]
  caseStudies  CaseStudy[]
  // Timestamps
  createdAt    DateTime @default(now())
  updatedAt    DateTime @updatedAt
  deletedAt    DateTime?

  @@index([slug])
  @@index([displayOrder])
  @@map("services")
}

model SubService {
  id          String   @id @default(cuid())
  title       String
  slug        String
  description String?  @db.Text
  serviceId   String
  service     Service  @relation(fields: [serviceId], references: [id], onDelete: Cascade)
  displayOrder Int     @default(0)
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt

  @@unique([serviceId, slug])
  @@map("sub_services")
}

model ServiceFaq {
  id        String   @id @default(cuid())
  question  String   @db.Text
  answer    String   @db.Text
  serviceId String
  service   Service  @relation(fields: [serviceId], references: [id], onDelete: Cascade)
  order     Int      @default(0)
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt

  @@map("service_faqs")
}

// ═══════════════════════════════════════════
// CASE STUDIES
// ═══════════════════════════════════════════

model CaseStudy {
  id             String        @id @default(cuid())
  title          String
  slug           String        @unique
  // Project details
  clientName     String?
  industry       String?
  duration       String?                  // "3 months"
  year           Int?
  services       String[]                 // Service names used
  technologies   String[]
  // Content sections (Tiptap JSON or plain text)
  description    String?       @db.Text   // Short summary for cards
  challenge      String?       @db.Text   // Tiptap JSON
  solution       String?       @db.Text   // Tiptap JSON
  results        String?       @db.Text   // Tiptap JSON
  actions        String[]                 // Key action bullet points
  // Metrics
  metric         String?                  // Hero metric: "340% traffic increase"
  resultMetrics  Json?                    // [{label, value}]
  // Media
  featuredImage  String?                  // UploadThing URL
  galleryImages  String[]                 // Array of UploadThing URLs
  // Status
  status         ContentStatus @default(DRAFT)
  isFeatured     Boolean       @default(false)
  // SEO
  metaTitle       String?
  metaDescription String?
  ogTitle         String?
  ogImage         String?
  customSchema    String? @db.Text
  // Relations
  categoryId  String?
  category    Category?    @relation(fields: [categoryId], references: [id])
  serviceId   String?
  service     Service?     @relation(fields: [serviceId], references: [id])
  testimonial Testimonial?
  // Timestamps
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
  deletedAt   DateTime?

  @@index([slug])
  @@index([status, isFeatured])
  @@map("case_studies")
}

// ═══════════════════════════════════════════
// TESTIMONIALS
// ═══════════════════════════════════════════

model Testimonial {
  id            String   @id @default(cuid())
  quote         String   @db.Text
  authorName    String
  authorRole    String?
  authorCompany String?
  authorAvatar  String?  // UploadThing URL
  rating        Int?     // 1-5
  isActive      Boolean  @default(true)
  isFeatured    Boolean  @default(false)
  displayOrder  Int      @default(0)
  // Linked to case study (optional)
  caseStudyId   String?  @unique
  caseStudy     CaseStudy? @relation(fields: [caseStudyId], references: [id])
  createdAt     DateTime @default(now())
  updatedAt     DateTime @updatedAt

  @@map("testimonials")
}

// ═══════════════════════════════════════════
// TEAM MEMBERS
// ═══════════════════════════════════════════

model TeamMember {
  id           String   @id @default(cuid())
  name         String
  role         String
  bio          String?  @db.Text
  photo        String?  // UploadThing URL
  linkedinUrl  String?
  twitterUrl   String?
  isLeadership Boolean  @default(false)
  displayOrder Int      @default(0)
  isActive     Boolean  @default(true)
  createdAt    DateTime @default(now())
  updatedAt    DateTime @updatedAt
  deletedAt    DateTime?

  @@index([displayOrder])
  @@map("team_members")
}

// ═══════════════════════════════════════════
// CAREERS
// ═══════════════════════════════════════════

model Career {
  id             String         @id @default(cuid())
  title          String
  department     String
  location       String
  employmentType EmploymentType @default(FULL_TIME)
  description    String?        @db.Text  // Tiptap JSON
  requirements   String?        @db.Text  // Tiptap JSON
  status         CareerStatus   @default(OPEN)
  createdAt      DateTime       @default(now())
  updatedAt      DateTime       @updatedAt
  deletedAt      DateTime?

  @@map("careers")
}

// ═══════════════════════════════════════════
// MEDIA LIBRARY
// ═══════════════════════════════════════════

model Media {
  id          String   @id @default(cuid())
  filename    String
  url         String   @unique   // UploadThing URL
  key         String   @unique   // UploadThing key (for deletion)
  mimeType    String
  size        Int                // bytes
  width       Int?
  height      Int?
  alt         String?
  title       String?
  // Image variants (UploadThing generates these)
  thumbnailUrl String?           // 480px wide
  cardUrl      String?           // 960px wide
  heroUrl      String?           // 1600px wide
  uploadedBy   String?
  createdAt    DateTime @default(now())
  updatedAt    DateTime @updatedAt

  @@map("media")
}

// ═══════════════════════════════════════════
// REDIRECTS
// ═══════════════════════════════════════════

model Redirect {
  id         String       @id @default(cuid())
  from       String       @unique  // "/old-page"
  to         String                // "/new-page" or full URL
  statusCode RedirectType @default(PERMANENT)
  isActive   Boolean      @default(true)
  createdAt  DateTime     @default(now())
  updatedAt  DateTime     @updatedAt

  @@map("redirects")
}

// ═══════════════════════════════════════════
// SITE SETTINGS (key-value config store)
// ═══════════════════════════════════════════

model Setting {
  id        String   @id @default(cuid())
  key       String   @unique
  value     String   @db.Text
  group     String   @default("general")  // general | seo | integrations | navigation | footer
  label     String?                        // Human-readable label for admin UI
  type      String   @default("text")     // text | textarea | url | email | toggle | image
  updatedAt DateTime @updatedAt

  @@index([group])
  @@map("settings")
}

// ═══════════════════════════════════════════
// CONTACT FORM SUBMISSIONS
// ═══════════════════════════════════════════

model ContactSubmission {
  id          String   @id @default(cuid())
  name        String
  email       String
  phone       String?
  company     String?
  service     String?
  budget      String?
  message     String   @db.Text
  isRead      Boolean  @default(false)
  isArchived  Boolean  @default(false)
  ipAddress   String?
  userAgent   String?
  createdAt   DateTime @default(now())

  @@index([createdAt])
  @@index([isRead])
  @@map("contact_submissions")
}

// ═══════════════════════════════════════════
// NEWSLETTER SUBSCRIBERS
// ═══════════════════════════════════════════

model Subscriber {
  id          String            @id @default(cuid())
  email       String            @unique
  name        String?
  status      SubscriberStatus  @default(ACTIVE)
  source      String?           // "blog", "footer", "popup"
  confirmedAt DateTime?
  createdAt   DateTime          @default(now())
  updatedAt   DateTime          @updatedAt

  @@map("subscribers")
}

// ═══════════════════════════════════════════
// ENUMS
// ═══════════════════════════════════════════

enum ContentStatus {
  DRAFT
  PUBLISHED
  ARCHIVED
}

enum UserRole {
  SUPER_ADMIN
  ADMIN
  EDITOR
  VIEWER
}

enum EmploymentType {
  FULL_TIME
  PART_TIME
  CONTRACT
  FREELANCE
  INTERNSHIP
}

enum CareerStatus {
  OPEN
  CLOSED
  DRAFT
}

enum RedirectType {
  PERMANENT  // 301
  TEMPORARY  // 302
}

enum SubscriberStatus {
  ACTIVE
  UNSUBSCRIBED
  BOUNCED
}
```

---

## 2.2 — Run Migrations

```bash
# Create and apply the migration
npx prisma migrate dev --name init

# Generate Prisma client
npx prisma generate
```

---

## 2.3 — NextAuth Configuration (`src/lib/auth.ts`)

```typescript
import NextAuth from 'next-auth'
import { PrismaAdapter } from '@auth/prisma-adapter'
import Credentials from 'next-auth/providers/credentials'
import bcrypt from 'bcryptjs'
import { prisma } from './db'
import { z } from 'zod'

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
})

export const { handlers, auth, signIn, signOut } = NextAuth({
  adapter: PrismaAdapter(prisma),
  session: { strategy: 'jwt' },

  pages: {
    signIn: '/admin/login',
    error: '/admin/login',
  },

  callbacks: {
    jwt({ token, user }) {
      if (user) {
        token.id = user.id
        token.role = (user as { role: string }).role
        token.name = user.name
      }
      return token
    },
    session({ session, token }) {
      if (token) {
        session.user.id = token.id as string
        session.user.role = token.role as string
        session.user.name = token.name as string
      }
      return session
    },
    authorized({ auth: session, request: { nextUrl } }) {
      const isLoggedIn = !!session?.user
      const isAdminRoute = nextUrl.pathname.startsWith('/admin') &&
                           nextUrl.pathname !== '/admin/login'
      const isAdminApiRoute = nextUrl.pathname.startsWith('/api/admin')

      if ((isAdminRoute || isAdminApiRoute) && !isLoggedIn) {
        return Response.redirect(new URL('/admin/login', nextUrl))
      }
      return true
    },
  },

  providers: [
    Credentials({
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' },
      },
      async authorize(credentials) {
        const validated = loginSchema.safeParse(credentials)
        if (!validated.success) return null

        const user = await prisma.user.findUnique({
          where: { email: validated.data.email, isActive: true },
        })
        if (!user || !user.password) return null

        const isValid = await bcrypt.compare(validated.data.password, user.password)
        if (!isValid) return null

        await prisma.user.update({
          where: { id: user.id },
          data: { lastLoginAt: new Date() },
        })

        return {
          id: user.id,
          email: user.email,
          name: user.name,
          role: user.role,
        }
      },
    }),
  ],
})
```

---

## 2.4 — Middleware (`src/middleware.ts`)

```typescript
import { auth } from '@/lib/auth'

export default auth

export const config = {
  matcher: [
    '/admin/((?!login).*)',
    '/api/admin/:path*',
  ],
}
```

---

## 2.5 — Auth API Route (`src/app/api/auth/[...nextauth]/route.ts`)

```typescript
import { handlers } from '@/lib/auth'
export const { GET, POST } = handlers
```

---

## 2.6 — Seed File (`prisma/seed.ts`)

```typescript
import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Seeding database...')

  // ── Admin user
  const password = await bcrypt.hash('AlphaGate@2026', 12)
  await prisma.user.upsert({
    where: { email: 'admin@alphagate.in' },
    update: {},
    create: {
      name: 'AlphaGate Admin',
      email: 'admin@alphagate.in',
      password,
      role: 'SUPER_ADMIN',
    },
  })
  console.log('✅ Admin user created: admin@alphagate.in')

  // ── 8 Services
  const services = [
    {
      title: 'Blockchain Development',
      slug: 'blockchain-development',
      icon: 'Blocks',
      categoryLabel: 'Development Services',
      displayOrder: 1,
      shortDescription: 'Build DeFi protocols, NFT marketplaces, crypto exchanges, and smart contracts.',
      keyCapabilities: ['Smart Contracts', 'DeFi Protocols', 'NFT Marketplaces', 'Crypto Exchanges', 'Token Development', 'Blockchain Wallets'],
      relatedSlugs: ['web3-marketing', 'whitepaper-writing', 'web-development'],
    },
    {
      title: 'Web3 Marketing',
      slug: 'web3-marketing',
      icon: 'Megaphone',
      categoryLabel: 'Marketing & Strategy',
      displayOrder: 2,
      shortDescription: 'ICO marketing, NFT campaigns, token marketing, and crypto community growth.',
      keyCapabilities: ['ICO Marketing', 'NFT Marketing', 'Token Campaigns', 'Crypto PR', 'Community Management', 'Influencer Marketing'],
      relatedSlugs: ['blockchain-development', 'seo', 'digital-marketing'],
    },
    {
      title: 'SEO Services',
      slug: 'seo',
      icon: 'Search',
      categoryLabel: 'Marketing & Strategy',
      displayOrder: 3,
      shortDescription: 'Technical SEO, local SEO, AI/GEO optimization, and content strategy.',
      keyCapabilities: ['Technical SEO', 'Local SEO', 'E-commerce SEO', 'AI SEO / GEO', 'Content Strategy', 'Link Building'],
      relatedSlugs: ['digital-marketing', 'web-development', 'web3-marketing'],
    },
    {
      title: 'Digital Marketing',
      slug: 'digital-marketing',
      icon: 'TrendingUp',
      categoryLabel: 'Marketing & Strategy',
      displayOrder: 4,
      shortDescription: 'PPC advertising, social media marketing, content marketing, and email campaigns.',
      keyCapabilities: ['PPC Advertising', 'Social Media Marketing', 'Content Marketing', 'Email Marketing', 'Analytics', 'CRO'],
      relatedSlugs: ['seo', 'web3-marketing', 'web-development'],
    },
    {
      title: 'Web Development',
      slug: 'web-development',
      icon: 'Code2',
      categoryLabel: 'Development Services',
      displayOrder: 5,
      shortDescription: 'React, Next.js, custom web applications, e-commerce, and CMS development.',
      keyCapabilities: ['React / Next.js', 'E-commerce', 'Custom Web Apps', 'CMS Development', 'API Development', 'WordPress'],
      relatedSlugs: ['mobile-app-development', 'ai-ml-development', 'blockchain-development'],
    },
    {
      title: 'Mobile App Development',
      slug: 'mobile-app-development',
      icon: 'Smartphone',
      categoryLabel: 'Development Services',
      displayOrder: 6,
      shortDescription: 'iOS, Android, React Native, and Flutter cross-platform mobile apps.',
      keyCapabilities: ['iOS Development', 'Android Development', 'React Native', 'Flutter', 'App Store Optimization', 'UI/UX Design'],
      relatedSlugs: ['web-development', 'ai-ml-development', 'blockchain-development'],
    },
    {
      title: 'AI & ML Development',
      slug: 'ai-ml-development',
      icon: 'Brain',
      categoryLabel: 'Development Services',
      displayOrder: 7,
      shortDescription: 'Custom AI agents, ML model development, data annotation, and AI integration.',
      keyCapabilities: ['Custom AI Agents', 'ML Model Development', 'Data Annotation', 'NLP Solutions', 'Computer Vision', 'AI Integration'],
      relatedSlugs: ['web-development', 'blockchain-development', 'digital-marketing'],
    },
    {
      title: 'Whitepaper Writing',
      slug: 'whitepaper-writing',
      icon: 'FileText',
      categoryLabel: 'Marketing & Strategy',
      displayOrder: 8,
      shortDescription: 'Crypto whitepapers, technical documentation, pitch decks, and litepaper writing.',
      keyCapabilities: ['Crypto Whitepapers', 'Litepapers', 'Technical Documentation', 'Pitch Decks', 'Tokenomics Design', 'Business Plans'],
      relatedSlugs: ['blockchain-development', 'web3-marketing', 'digital-marketing'],
    },
  ]

  for (const service of services) {
    await prisma.service.upsert({
      where: { slug: service.slug },
      update: {},
      create: { ...service, status: 'PUBLISHED' },
    })
  }
  console.log(`✅ ${services.length} services seeded`)

  // ── Default Settings
  const settings = [
    // General
    { key: 'site_name', value: 'AlphaGate', group: 'general', label: 'Site Name', type: 'text' },
    { key: 'site_tagline', value: 'Blockchain Development, Web3 Marketing & AI Solutions', group: 'general', label: 'Tagline', type: 'text' },
    { key: 'site_url', value: 'https://alphagate.in', group: 'general', label: 'Site URL', type: 'url' },
    { key: 'contact_email', value: 'info@alphagate.in', group: 'general', label: 'Contact Email', type: 'email' },
    { key: 'contact_phone', value: '+91 9521389201', group: 'general', label: 'Phone (India)', type: 'text' },
    { key: 'address_india', value: '113, Chandra Plaza, Mewar Circle Shobhagpura, Udaipur, Rajasthan 313001', group: 'general', label: 'India Address', type: 'textarea' },
    { key: 'address_usa', value: '56 Newark St, Hoboken, New Jersey 07030, US', group: 'general', label: 'USA Address', type: 'textarea' },
    // Social
    { key: 'social_linkedin', value: 'https://www.linkedin.com/company/alphagate', group: 'general', label: 'LinkedIn URL', type: 'url' },
    { key: 'social_twitter', value: 'https://twitter.com/AlphaGateIn', group: 'general', label: 'Twitter/X URL', type: 'url' },
    { key: 'social_github', value: 'https://github.com/alphagate', group: 'general', label: 'GitHub URL', type: 'url' },
    // SEO
    { key: 'meta_title_suffix', value: '| AlphaGate', group: 'seo', label: 'Meta Title Suffix', type: 'text' },
    { key: 'default_meta_description', value: 'Full-stack blockchain development, Web3 marketing, SEO, AI/ML, and digital services. 50+ projects delivered from India & USA.', group: 'seo', label: 'Default Meta Description', type: 'textarea' },
    { key: 'default_og_image', value: '/images/og-default.jpg', group: 'seo', label: 'Default OG Image', type: 'image' },
    { key: 'google_site_verification', value: '', group: 'seo', label: 'Google Site Verification', type: 'text' },
    { key: 'google_analytics_id', value: '', group: 'integrations', label: 'Google Analytics ID', type: 'text' },
  ]

  for (const setting of settings) {
    await prisma.setting.upsert({
      where: { key: setting.key },
      update: {},
      create: setting,
    })
  }
  console.log(`✅ ${settings.length} settings seeded`)

  // ── Sample Author
  await prisma.author.upsert({
    where: { slug: 'alphagate-team' },
    update: {},
    create: {
      name: 'AlphaGate Team',
      slug: 'alphagate-team',
      email: 'content@alphagate.in',
      role: 'Content Team',
      bio: 'The AlphaGate content team comprises blockchain developers, Web3 marketers, and AI specialists sharing insights on the latest in digital technology.',
      expertise: ['Blockchain', 'Web3', 'AI/ML', 'SEO', 'Digital Marketing'],
    },
  })
  console.log('✅ Default author created')

  // ── Sample Categories
  const categories = [
    { name: 'Blockchain', slug: 'blockchain' },
    { name: 'Web3', slug: 'web3' },
    { name: 'AI & ML', slug: 'ai-ml' },
    { name: 'SEO', slug: 'seo' },
    { name: 'Digital Marketing', slug: 'digital-marketing' },
    { name: 'Web Development', slug: 'web-development' },
    { name: 'Case Study', slug: 'case-study' },
    { name: 'Industry News', slug: 'industry-news' },
  ]

  for (const cat of categories) {
    await prisma.category.upsert({
      where: { slug: cat.slug },
      update: {},
      create: cat,
    })
  }
  console.log(`✅ ${categories.length} categories seeded`)

  console.log('\n🎉 Seeding complete!')
  console.log('─────────────────────────────')
  console.log('Admin login: admin@alphagate.in')
  console.log('Password: AlphaGate@2026')
  console.log('URL: http://localhost:3000/admin')
}

main()
  .catch((e) => {
    console.error('❌ Seed failed:', e)
    process.exit(1)
  })
  .finally(() => prisma.$disconnect())
```

Add to `package.json`:
```json
"prisma": {
  "seed": "ts-node --compiler-options {\"module\":\"CommonJS\"} prisma/seed.ts"
}
```

Install ts-node if needed: `npm install -D ts-node`

Run seed: `npx prisma db seed`

---

## 2.7 — Zod Validation Schemas

Create `src/lib/validations/post.ts`:
```typescript
import { z } from 'zod'

export const createPostSchema = z.object({
  title:           z.string().min(1).max(200),
  slug:            z.string().min(1).regex(/^[a-z0-9-]+$/),
  excerpt:         z.string().max(300).optional().nullable(),
  content:         z.string().min(1),
  featuredImage:   z.string().url().optional().nullable(),
  imageAlt:        z.string().max(200).optional().nullable(),
  tags:            z.array(z.string()).default([]),
  status:          z.enum(['DRAFT', 'PUBLISHED', 'ARCHIVED']).default('DRAFT'),
  authorId:        z.string().cuid(),
  categoryId:      z.string().cuid().optional().nullable(),
  metaTitle:       z.string().max(60).optional().nullable(),
  metaDescription: z.string().max(160).optional().nullable(),
  ogTitle:         z.string().max(90).optional().nullable(),
  ogImage:         z.string().url().optional().nullable(),
  customCode:      z.string().optional().nullable(),
  customSchema:    z.string().optional().nullable(),
})

export const updatePostSchema = createPostSchema.partial()
export type CreatePostInput = z.infer<typeof createPostSchema>
export type UpdatePostInput = z.infer<typeof updatePostSchema>
```

Create similar schemas for: `page.ts`, `service.ts`, `caseStudy.ts`, `author.ts`, `teamMember.ts`, `career.ts`, `redirect.ts`, `contact.ts`

### `src/lib/validations/contact.ts`
```typescript
import { z } from 'zod'

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export const contactSchema = z.object({
  name:    z.string().min(2).max(100),
  email:   z.string().regex(emailRegex, 'Invalid email address'),
  phone:   z.string().optional(),
  company: z.string().optional(),
  service: z.string().min(1, 'Please select a service'),
  budget:  z.enum(['under_5k', '5k_15k', '15k_50k', 'above_50k', 'not_sure']),
  message: z.string().min(20).max(2000),
})

export type ContactInput = z.infer<typeof contactSchema>
```

---

## 2.8 — API Route Pattern (Template for All Collections)

Use this pattern for every collection. Example: `src/app/api/admin/posts/route.ts`

```typescript
import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/lib/auth'
import { prisma } from '@/lib/db'
import { createPostSchema } from '@/lib/validations/post'
import type { ApiResponse, PaginatedResponse } from '@/types'

// Helper
function ok<T>(data: T, status = 200) {
  return NextResponse.json<ApiResponse<T>>({ success: true, data }, { status })
}
function err(error: string, status = 400) {
  return NextResponse.json<ApiResponse>({ success: false, error }, { status })
}

// GET /api/admin/posts — list with pagination + filters
export async function GET(request: NextRequest) {
  const session = await auth()
  if (!session) return err('Unauthorized', 401)

  const { searchParams } = new URL(request.url)
  const page   = Math.max(1, parseInt(searchParams.get('page') || '1'))
  const limit  = Math.min(100, parseInt(searchParams.get('limit') || '10'))
  const status = searchParams.get('status') || undefined
  const search = searchParams.get('search') || undefined
  const cat    = searchParams.get('category') || undefined

  const where = {
    deletedAt: null,
    ...(status && { status: status as 'DRAFT' | 'PUBLISHED' | 'ARCHIVED' }),
    ...(cat && { categoryId: cat }),
    ...(search && {
      OR: [
        { title: { contains: search, mode: 'insensitive' as const } },
        { excerpt: { contains: search, mode: 'insensitive' as const } },
      ],
    }),
  }

  const [items, total] = await Promise.all([
    prisma.post.findMany({
      where,
      orderBy: { updatedAt: 'desc' },
      take: limit,
      skip: (page - 1) * limit,
      include: {
        author:   { select: { name: true, avatar: true } },
        category: { select: { name: true } },
      },
    }),
    prisma.post.count({ where }),
  ])

  return ok<PaginatedResponse<typeof items[0]>>({
    items, total, page, limit, pages: Math.ceil(total / limit),
  })
}

// POST /api/admin/posts — create
export async function POST(request: NextRequest) {
  const session = await auth()
  if (!session) return err('Unauthorized', 401)

  const body = await request.json()
  const validated = createPostSchema.safeParse(body)
  if (!validated.success) return err(validated.error.errors[0].message)

  const data = validated.data
  const post = await prisma.post.create({
    data: {
      ...data,
      publishedAt: data.status === 'PUBLISHED' ? new Date() : null,
    },
  })

  return ok(post, 201)
}
```

Create `src/app/api/admin/posts/[id]/route.ts`:
```typescript
// GET single, PUT update, DELETE (soft)
export async function GET(req: NextRequest, { params }: { params: { id: string } }) { ... }
export async function PUT(req: NextRequest, { params }: { params: { id: string } }) { ... }
export async function DELETE(req: NextRequest, { params }: { params: { id: string } }) {
  // Soft delete:
  await prisma.post.update({
    where: { id: params.id },
    data: { deletedAt: new Date() },
  })
  return ok({ deleted: true })
}
```

Create the same structure for ALL collections:
- posts, pages, services, case-studies, authors, categories
- team, careers, media, redirects, testimonials, settings, users

---

## 2.9 — Contact Form API (`src/app/api/contact/route.ts`)

```typescript
import { NextRequest } from 'next/server'
import { Resend } from 'resend'
import { prisma } from '@/lib/db'
import { contactSchema } from '@/lib/validations/contact'

const resend = new Resend(process.env.RESEND_API_KEY)

// Simple in-memory rate limiter (3 requests per IP per 10 minutes)
const rateLimiter = new Map<string, { count: number; resetAt: number }>()

export async function POST(request: NextRequest) {
  // Rate limiting
  const ip = request.headers.get('x-forwarded-for') || 'unknown'
  const now = Date.now()
  const limit = rateLimiter.get(ip)

  if (limit && now < limit.resetAt) {
    if (limit.count >= 3) {
      return Response.json(
        { success: false, error: 'Too many requests. Please try again later.' },
        { status: 429 }
      )
    }
    limit.count++
  } else {
    rateLimiter.set(ip, { count: 1, resetAt: now + 10 * 60 * 1000 })
  }

  // Parse + validate
  const body = await request.json()
  const validated = contactSchema.safeParse(body)
  if (!validated.success) {
    return Response.json(
      { success: false, error: validated.error.errors[0].message },
      { status: 400 }
    )
  }

  const data = validated.data

  // Save to DB
  await prisma.contactSubmission.create({
    data: {
      ...data,
      ipAddress: ip,
      userAgent: request.headers.get('user-agent') || undefined,
    },
  })

  // Send email (fail silently in dev if no API key)
  if (process.env.RESEND_API_KEY) {
    await resend.emails.send({
      from: process.env.CONTACT_FROM_EMAIL || 'noreply@alphagate.in',
      to:   process.env.CONTACT_TO_EMAIL   || 'info@alphagate.in',
      replyTo: data.email,
      subject: `New inquiry: ${data.name} — ${data.service}`,
      html: `
        <h2 style="font-family:sans-serif">New Contact Form Submission</h2>
        <table style="font-family:sans-serif;font-size:14px;border-collapse:collapse">
          <tr><td style="padding:4px 12px 4px 0;color:#64748b">Name</td><td>${data.name}</td></tr>
          <tr><td style="padding:4px 12px 4px 0;color:#64748b">Email</td><td>${data.email}</td></tr>
          <tr><td style="padding:4px 12px 4px 0;color:#64748b">Phone</td><td>${data.phone || '—'}</td></tr>
          <tr><td style="padding:4px 12px 4px 0;color:#64748b">Company</td><td>${data.company || '—'}</td></tr>
          <tr><td style="padding:4px 12px 4px 0;color:#64748b">Service</td><td>${data.service}</td></tr>
          <tr><td style="padding:4px 12px 4px 0;color:#64748b">Budget</td><td>${data.budget}</td></tr>
        </table>
        <p style="font-family:sans-serif;font-size:14px;margin-top:16px"><strong>Message:</strong><br>${data.message}</p>
      `,
    })
  }

  return Response.json({ success: true })
}
```

---

## 2.10 — UploadThing Setup

### `src/lib/uploadthing.ts`
```typescript
import { createUploadthing, type FileRouter } from 'uploadthing/next'
import { auth } from './auth'

const f = createUploadthing()

export const uploadRouter = {
  imageUploader: f({ image: { maxFileSize: '8MB', maxFileCount: 10 } })
    .middleware(async () => {
      const session = await auth()
      if (!session?.user) throw new Error('Unauthorized')
      return { userId: session.user.id }
    })
    .onUploadComplete(async ({ metadata, file }) => {
      // Save to media library
      const { prisma } = await import('./db')
      await prisma.media.create({
        data: {
          filename: file.name,
          url: file.url,
          key: file.key,
          mimeType: file.type,
          size: file.size,
          uploadedBy: metadata.userId,
        },
      })
      return { url: file.url }
    }),
} satisfies FileRouter

export type OurFileRouter = typeof uploadRouter
```

### `src/app/api/uploadthing/route.ts`
```typescript
import { createRouteHandler } from 'uploadthing/next'
import { uploadRouter } from '@/lib/uploadthing'

export const { GET, POST } = createRouteHandler({ router: uploadRouter })
```

---

## 2.11 — Phase 2 Completion Checklist

### Database
- [ ] `prisma/schema.prisma` complete with all 16 models
- [ ] `npx prisma migrate dev --name init` runs cleanly
- [ ] `npx prisma generate` completes
- [ ] `npx prisma db seed` runs and outputs success messages
- [ ] `npx prisma studio` opens and shows all tables with seed data
- [ ] All 8 services in DB with correct slugs
- [ ] Admin user in DB (admin@alphagate.in)
- [ ] All default settings seeded

### Auth
- [ ] `src/lib/auth.ts` with credentials provider
- [ ] `src/middleware.ts` protecting /admin/* and /api/admin/*
- [ ] `src/app/api/auth/[...nextauth]/route.ts` created
- [ ] Login at `/admin/login` works (test manually)
- [ ] Invalid credentials return error
- [ ] Successful login redirects to `/admin`
- [ ] Unauthenticated access to `/admin` redirects to login

### API Routes
- [ ] All 13 collection API routes created (GET list + POST create)
- [ ] All 13 collection [id] routes created (GET + PUT + DELETE)
- [ ] All routes check auth before DB operations
- [ ] All routes validate with Zod
- [ ] Soft delete pattern on all content models
- [ ] Contact form API with rate limiting + Resend + DB save
- [ ] UploadThing API route working

### Validation
- [ ] Zod schemas for all 10+ collections in `src/lib/validations/`
- [ ] Contact schema with proper email regex
- [ ] All schemas exported with TypeScript types

### Quality
- [ ] `npm run build` — zero errors
- [ ] `npm run lint` — zero errors
- [ ] `npx tsc --noEmit` — zero errors
- [ ] No `any` types anywhere
