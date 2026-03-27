# PHASE 1 — Project Setup & Design System
# Run this phase FIRST before anything else.

> Read AGENTS.md first. All rules apply.
> This phase: scaffold the project, install all packages, configure design system.
> Stop condition: All checklist items done + build passes. Wait for approval.

---

## 1.1 — Create the Project

```bash
npx create-next-app@latest alphagate \
  --typescript \
  --tailwind \
  --eslint \
  --app \
  --src-dir \
  --import-alias "@/*" \
  --use-npm

cd alphagate
```

---

## 1.2 — Install All Dependencies

Run all at once:

```bash
# Core UI
npm install framer-motion lucide-react clsx tailwind-merge

# Database
npm install prisma @prisma/client

# Auth
npm install next-auth@beta @auth/prisma-adapter bcryptjs
npm install -D @types/bcryptjs

# Uploads
npm install uploadthing @uploadthing/react

# Email
npm install resend

# Rich text editor (Tiptap)
npm install @tiptap/react @tiptap/pm @tiptap/starter-kit
npm install @tiptap/extension-image @tiptap/extension-link
npm install @tiptap/extension-placeholder @tiptap/extension-character-count
npm install @tiptap/extension-code-block-lowlight lowlight

# Validation
npm install zod

# Utilities
npm install date-fns slugify

# Dev tools
npm install -D prettier eslint-config-prettier @types/node

# OG Image generation
npm install @vercel/og
```

### Install shadcn/ui (for admin only)

```bash
npx shadcn@latest init
```

Select during init:
- Style: **Default**
- Base color: **Slate**
- CSS variables: **Yes**

Then add components:
```bash
npx shadcn@latest add button input label textarea select checkbox
npx shadcn@latest add table badge card separator skeleton avatar
npx shadcn@latest add dropdown-menu dialog alert-dialog sheet
npx shadcn@latest add toast toaster form switch tabs
npx shadcn@latest add command popover scroll-area
```

---

## 1.3 — Initialize Prisma

```bash
npx prisma init --datasource-provider postgresql
```

This creates `prisma/schema.prisma` and adds `DATABASE_URL` to `.env`.
Leave schema.prisma empty for now — Phase 2 fills it.

---

## 1.4 — Configure next.config.ts

```typescript
import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  // Image optimization
  images: {
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    minimumCacheTTL: 31536000,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'utfs.io',    // UploadThing CDN
      },
      {
        protocol: 'https',
        hostname: '*.ufs.sh',   // UploadThing alternate CDN
      },
    ],
  },

  // Security
  compress: true,
  poweredByHeader: false,

  // Security headers
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'X-XSS-Protection', value: '1; mode=block' },
          { key: 'Referrer-Policy', value: 'origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
        ],
      },
      {
        // Long-cache for static assets
        source: '/images/(.*)',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=31536000, immutable' },
        ],
      },
    ]
  },

  // Redirects (dynamic ones come from DB via middleware)
  async redirects() {
    return [
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'www.alphagate.in' }],
        destination: 'https://alphagate.in/:path*',
        permanent: true,
      },
    ]
  },
}

export default nextConfig
```

---

## 1.5 — Configure TypeScript (tsconfig.json)

```json
{
  "compilerOptions": {
    "lib": ["dom", "dom.iterable", "esnext"],
    "allowJs": true,
    "skipLibCheck": true,
    "strict": true,
    "noEmit": true,
    "esModuleInterop": true,
    "module": "esnext",
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "jsx": "preserve",
    "incremental": true,
    "plugins": [{ "name": "next" }],
    "paths": {
      "@/*": ["./src/*"]
    }
  },
  "include": ["next-env.d.ts", "**/*.ts", "**/*.tsx", ".next/types/**/*.ts"],
  "exclude": ["node_modules"]
}
```

---

## 1.6 — Configure Tailwind (tailwind.config.ts)

```typescript
import type { Config } from 'tailwindcss'

const config: Config = {
  darkMode: ['class'],
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['var(--font-display)', 'sans-serif'],
        body: ['var(--font-body)', 'sans-serif'],
      },
      colors: {
        primary: {
          50:  'var(--color-primary-50)',
          100: 'var(--color-primary-100)',
          200: 'var(--color-primary-200)',
          300: 'var(--color-primary-300)',
          400: 'var(--color-primary-400)',
          500: 'var(--color-primary-500)',
          600: 'var(--color-primary-600)',
          700: 'var(--color-primary-700)',
          800: 'var(--color-primary-800)',
          900: 'var(--color-primary-900)',
          950: 'var(--color-primary-950)',
        },
        accent: {
          400: 'var(--color-accent-400)',
          500: 'var(--color-accent-500)',
          600: 'var(--color-accent-600)',
        },
        neutral: {
          50:  'var(--color-neutral-50)',
          100: 'var(--color-neutral-100)',
          200: 'var(--color-neutral-200)',
          300: 'var(--color-neutral-300)',
          400: 'var(--color-neutral-400)',
          500: 'var(--color-neutral-500)',
          600: 'var(--color-neutral-600)',
          700: 'var(--color-neutral-700)',
          800: 'var(--color-neutral-800)',
          900: 'var(--color-neutral-900)',
          950: 'var(--color-neutral-950)',
        },
      },
      boxShadow: {
        card:       'var(--shadow-card)',
        'card-hover': 'var(--shadow-card-hover)',
        nav:        'var(--shadow-nav)',
        button:     'var(--shadow-button)',
      },
    },
  },
  plugins: [require('@tailwindcss/typography')],
}

export default config
```

Install typography plugin:
```bash
npm install -D @tailwindcss/typography
```

---

## 1.7 — globals.css (Complete Design System)

```css
/* src/styles/globals.css */
@import "tailwindcss";

/* ─── CSS Custom Properties ─── */
:root {
  /* Primary — Deep Navy Blue */
  --color-primary-50:  #eef4ff;
  --color-primary-100: #d9e6ff;
  --color-primary-200: #bcd4ff;
  --color-primary-300: #8eb8ff;
  --color-primary-400: #5990ff;
  --color-primary-500: #3366ff;
  --color-primary-600: #1a44f5;
  --color-primary-700: #1333e1;
  --color-primary-800: #162cb6;
  --color-primary-900: #182a8f;
  --color-primary-950: #0c1452;

  /* Accent — Electric Cyan */
  --color-accent-50:  #ecfeff;
  --color-accent-100: #cffafe;
  --color-accent-200: #a5f3fc;
  --color-accent-300: #67e8f9;
  --color-accent-400: #22d3ee;
  --color-accent-500: #06b6d4;
  --color-accent-600: #0891b2;
  --color-accent-700: #0e7490;

  /* Neutral — Slate */
  --color-neutral-50:  #f8fafc;
  --color-neutral-100: #f1f5f9;
  --color-neutral-200: #e2e8f0;
  --color-neutral-300: #cbd5e1;
  --color-neutral-400: #94a3b8;
  --color-neutral-500: #64748b;
  --color-neutral-600: #475569;
  --color-neutral-700: #334155;
  --color-neutral-800: #1e293b;
  --color-neutral-900: #0f172a;
  --color-neutral-950: #020617;

  /* Semantic */
  --color-success: #10b981;
  --color-warning: #f59e0b;
  --color-error:   #ef4444;

  /* Backgrounds */
  --color-bg-primary:        #ffffff;
  --color-bg-secondary:      #f8fafc;
  --color-bg-dark:           #0f172a;
  --color-bg-dark-secondary: #1e293b;

  /* Shadows */
  --shadow-card:        0 1px 3px rgba(15,23,42,0.04), 0 6px 16px rgba(15,23,42,0.06);
  --shadow-card-hover:  0 4px 12px rgba(15,23,42,0.06), 0 12px 32px rgba(15,23,42,0.1);
  --shadow-nav:         0 1px 3px rgba(15,23,42,0.05), 0 4px 12px rgba(15,23,42,0.04);
  --shadow-button:      0 1px 2px rgba(15,23,42,0.05), 0 2px 8px rgba(15,23,42,0.08);
}

/* ─── Font Utilities ─── */
@utility font-display { font-family: var(--font-display), sans-serif; }
@utility font-body    { font-family: var(--font-body), sans-serif; }

/* ─── Base Styles ─── */
@layer base {
  * { border-color: var(--color-neutral-200); box-sizing: border-box; }
  html { scroll-behavior: smooth; }
  body {
    margin: 0;
    background-color: var(--color-bg-primary);
    color: var(--color-neutral-700);
    font-family: var(--font-body), sans-serif;
    font-size: 15px;
    line-height: 1.7;
    -webkit-font-smoothing: antialiased;
    text-rendering: optimizeLegibility;
  }
  h1, h2, h3, h4, h5, h6 {
    margin: 0;
    font-family: var(--font-display), sans-serif;
    color: var(--color-neutral-900);
    text-wrap: balance;
  }
  p { margin: 0; text-wrap: pretty; }
  a { color: inherit; text-decoration: none; }
  img, video { max-width: 100%; }
}

/* ─── Typography Scale ─── */
@layer components {
  .text-h1 {
    @apply font-display text-[2.25rem] leading-[1.1] font-bold tracking-[-0.02em] md:text-[4rem];
  }
  .text-h2 {
    @apply font-display text-[1.75rem] leading-[1.15] font-bold tracking-[-0.01em] md:text-[2.75rem];
  }
  .text-h3 {
    @apply font-display text-[1.375rem] leading-[1.25] font-semibold tracking-[-0.01em] md:text-[1.75rem];
  }
  .text-h4 {
    @apply font-display text-[1.125rem] leading-[1.3] font-semibold md:text-[1.375rem];
  }
  .text-body-lg { @apply text-base leading-[1.7] md:text-[1.125rem]; }
  .text-body    { @apply text-[15px] leading-[1.7] md:text-base; }
  .text-body-sm { @apply text-[13px] leading-[1.6] md:text-sm; }
  .text-caption { @apply text-xs leading-[1.5] tracking-[0.05em] font-medium; }

  /* Section label: "OUR SERVICES" style */
  .section-label {
    @apply flex items-center gap-3 font-display text-[12px] font-semibold uppercase tracking-[0.1em] md:text-[13px];
  }
  .section-label::before {
    content: "";
    @apply block h-0.5 w-6 rounded-full bg-current;
  }

  /* Layout shells */
  .container-shell { @apply mx-auto w-full max-w-7xl px-6; }
  .section-shell   { @apply py-14 md:py-20; }
  .section-gap     { @apply mb-10 md:mb-14; }

  /* Shadow utilities */
  .shadow-card       { box-shadow: var(--shadow-card); }
  .shadow-card-hover { box-shadow: var(--shadow-card-hover); }
  .shadow-nav        { box-shadow: var(--shadow-nav); }
  .shadow-button     { box-shadow: var(--shadow-button); }

  /* Background mesh overlay (hero sections) */
  .mesh-overlay {
    background-image:
      radial-gradient(circle at 20% 25%, rgba(255,255,255,0.08) 0 2px, transparent 2px),
      radial-gradient(circle at 70% 70%, rgba(255,255,255,0.06) 0 2px, transparent 2px);
    background-size: 32px 32px;
  }

  /* Marquee (TrustBar) */
  .marquee-track {
    width: max-content;
    display: flex;
    white-space: nowrap;
    animation: marquee 24s linear infinite;
  }

  /* CMS / rich text rendered content */
  .cms-richtext > * + *  { margin-top: 1rem; }
  .cms-richtext h1,
  .cms-richtext h2,
  .cms-richtext h3       { margin-top: 2rem; font-family: var(--font-display), sans-serif; }
  .cms-richtext a        { color: var(--color-primary-600); text-decoration: underline; text-underline-offset: 0.15em; }
  .cms-richtext ul,
  .cms-richtext ol       { margin: 1rem 0; padding-left: 1.5rem; }
  .cms-richtext li + li  { margin-top: 0.35rem; }
  .cms-richtext img      { border-radius: 0.75rem; }
  .cms-richtext blockquote {
    border-left: 3px solid var(--color-primary-300);
    padding-left: 1rem;
    color: var(--color-neutral-500);
    font-style: italic;
  }
  .cms-richtext pre {
    background: var(--color-neutral-900);
    color: var(--color-neutral-100);
    padding: 1rem 1.25rem;
    border-radius: 0.5rem;
    overflow-x: auto;
    font-size: 0.875rem;
  }

  /* Accessibility */
  .skip-link {
    position: absolute;
    left: 0.75rem;
    top: 0.75rem;
    z-index: 100;
    transform: translateY(-200%);
    border-radius: 0.5rem;
    background: var(--color-primary-600);
    padding: 0.5rem 0.875rem;
    color: #fff;
    font-weight: 600;
    transition: transform 0.2s ease;
  }
  .skip-link:focus {
    transform: translateY(0);
    outline: 2px solid var(--color-accent-300);
    outline-offset: 2px;
  }
}

/* ─── Keyframes ─── */
@keyframes marquee {
  0%   { transform: translateX(0); }
  100% { transform: translateX(-50%); }
}

@keyframes float {
  0%, 100% { transform: translateY(0px); }
  50%       { transform: translateY(-10px); }
}
```

---

## 1.8 — Core Utility Files

### `src/lib/utils.ts`

```typescript
import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function titleCase(value: string): string {
  return value
    .split(/[-_\s]+/)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(' ')
}

export function serviceTitleFromSlug(slug: string): string {
  return titleCase(slug)
    .replace('Ai', 'AI')
    .replace('Ml', 'ML')
    .replace('Seo', 'SEO')
}

export function formatDate(date: Date | string): string {
  return new Date(date).toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  })
}

export function formatBytes(bytes: number): string {
  if (bytes === 0) return '0 B'
  const k = 1024
  const sizes = ['B', 'KB', 'MB', 'GB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(1))} ${sizes[i]}`
}

export function readingTime(content: string): number {
  const wordsPerMinute = 200
  const words = content.trim().split(/\s+/).length
  return Math.ceil(words / wordsPerMinute)
}

export function truncate(str: string, length: number): string {
  if (str.length <= length) return str
  return str.slice(0, length).trimEnd() + '...'
}

export function absoluteUrl(path: string): string {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://alphagate.in'
  return `${baseUrl}${path}`
}
```

### `src/lib/db.ts`

```typescript
import { PrismaClient } from '@prisma/client'

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined
}

export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    log: process.env.NODE_ENV === 'development'
      ? ['query', 'error', 'warn']
      : ['error'],
  })

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma
```

### `src/components/shared/IconMap.tsx`

```typescript
import {
  Blocks, Megaphone, Search, TrendingUp, Code2, Smartphone,
  Brain, FileText, Layers, Globe, BarChart3, Laptop,
  BookOpen, Rocket, type LucideIcon,
} from 'lucide-react'

const iconMap: Record<string, LucideIcon> = {
  Blocks, Megaphone, Search, TrendingUp, Code2, Smartphone,
  Brain, FileText, Layers, Globe, BarChart3, Laptop,
  BookOpen, Rocket,
}

export function IconByName({
  name,
  className,
}: {
  name: string
  className?: string
}) {
  const Icon = iconMap[name]
  if (!Icon) return null
  return <Icon className={className} />
}
```

### `src/types/index.ts`

```typescript
// Shared types used across admin and public

export type ContentStatus = 'DRAFT' | 'PUBLISHED' | 'ARCHIVED'

export type UserRole = 'SUPER_ADMIN' | 'ADMIN' | 'EDITOR' | 'VIEWER'

export interface ApiResponse<T = unknown> {
  success: boolean
  data?: T
  error?: string
}

export interface PaginatedResponse<T> {
  items: T[]
  total: number
  page: number
  limit: number
  pages: number
}

export interface MediaAsset {
  id: string
  url: string
  filename: string
  alt?: string | null
  width?: number | null
  height?: number | null
  mimeType: string
  size: number
}

export interface SeoFields {
  metaTitle?: string | null
  metaDescription?: string | null
  ogTitle?: string | null
  ogImage?: string | null
}
```

---

## 1.9 — Root Layout with Fonts

### `src/app/layout.tsx` (true root — minimal, no nav/footer)

```typescript
import type { Metadata } from 'next'
import { Outfit, Source_Sans_3 } from 'next/font/google'
import '@/styles/globals.css'

const outfit = Outfit({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
})

const sourceSans = Source_Sans_3({
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || 'https://alphagate.in'
  ),
  title: {
    template: '%s | AlphaGate',
    default: 'AlphaGate — Blockchain Development, Web3 Marketing & AI Solutions',
  },
  description:
    'Full-stack blockchain development, Web3 marketing, SEO, AI/ML, and digital services. 50+ projects delivered from India & USA.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${outfit.variable} ${sourceSans.variable}`}>
        {children}
      </body>
    </html>
  )
}
```

---

## 1.10 — .env.example

```env
# ── Database (Neon PostgreSQL) ──────────────────────────────
# Get from: https://neon.tech → create project → copy connection string
DATABASE_URL="postgresql://user:password@ep-xxx.us-east-1.aws.neon.tech/alphagate?sslmode=require"
DIRECT_URL="postgresql://user:password@ep-xxx.us-east-1.aws.neon.tech/alphagate?sslmode=require"

# ── Auth ────────────────────────────────────────────────────
# Generate secret: openssl rand -base64 32
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-secret-here"

# ── UploadThing ─────────────────────────────────────────────
# Get from: https://uploadthing.com → create app
UPLOADTHING_SECRET="sk_live_..."
UPLOADTHING_APP_ID="..."

# ── Resend (Email) ──────────────────────────────────────────
# Get from: https://resend.com
RESEND_API_KEY="re_..."
CONTACT_FROM_EMAIL="noreply@alphagate.in"
CONTACT_TO_EMAIL="info@alphagate.in"

# ── Site ────────────────────────────────────────────────────
NEXT_PUBLIC_SITE_URL="https://alphagate.in"
NEXT_PUBLIC_SITE_NAME="AlphaGate"

# ── Analytics (optional) ────────────────────────────────────
NEXT_PUBLIC_GA_ID=""

# ── Google Search Console ────────────────────────────────────
GOOGLE_SITE_VERIFICATION=""
```

---

## 1.11 — Phase 1 Completion Checklist

- [ ] `npx create-next-app` ran successfully
- [ ] All npm packages installed with zero errors
- [ ] shadcn/ui initialized and all listed components added
- [ ] Prisma initialized (prisma/schema.prisma exists, empty)
- [ ] `next.config.ts` configured with image domains, security headers, www redirect
- [ ] `tsconfig.json` strict mode enabled
- [ ] `tailwind.config.ts` extended with all brand colors, fonts, shadows
- [ ] `src/styles/globals.css` complete with all CSS variables, typography scale, utility classes
- [ ] `src/lib/utils.ts` created with cn(), titleCase(), formatDate(), etc.
- [ ] `src/lib/db.ts` created with Prisma singleton
- [ ] `src/components/shared/IconMap.tsx` created
- [ ] `src/types/index.ts` created
- [ ] `src/app/layout.tsx` created with Outfit + Source Sans 3 fonts
- [ ] `.env.example` created with all variables documented
- [ ] `.env.local` created (copy from .env.example, fill real values for dev)
- [ ] `npm run build` — zero errors
- [ ] `npm run lint` — zero errors
- [ ] `npx tsc --noEmit` — zero errors
