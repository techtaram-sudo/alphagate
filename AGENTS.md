# AGENTS.md — AlphaGate Master Instructions
# Read this file before every single task. No exceptions.

---

## 🏢 Project Identity

**Company:** AlphaGate
**Website:** alphagate.in
**Niche:** Blockchain development, Web3 marketing, and IT services
**Offices:** Udaipur, Rajasthan, India (HQ) + Hoboken, NJ, USA
**Email:** info@alphagate.in | **Phone:** +91 9521389201

**8 Core Services:**
1. Blockchain Development
2. Web3 Marketing
3. SEO Services
4. Digital Marketing
5. Web Development
6. Mobile App Development
7. AI & ML Development
8. Whitepaper Writing

---

## 🏗️ Tech Stack — Non-Negotiable

```
Framework:         Next.js 15 (App Router only — NEVER pages router)
Language:          TypeScript 5 (strict mode — NEVER use `any`)
Styling:           Tailwind CSS v4
Admin UI:          shadcn/ui (dark theme, slate base)
Public UI:         Custom components (no shadcn on public site)
Animations:        Framer Motion
Icons:             Lucide React
Fonts:             Outfit (display) + Source Sans 3 (body) via next/font
Database:          PostgreSQL via Neon (serverless) + Prisma ORM
Auth:              NextAuth v5 / Auth.js (credentials provider)
File Uploads:      UploadThing
Email:             Resend
Rich Text:         Tiptap (admin editor) + custom renderer (public)
Validation:        Zod (every form, every API route)
Package Manager:   npm
Deployment:        Vercel
```

---

## 📁 Complete Folder Structure

```
alphagate/
├── AGENTS.md
├── PHASE-1-SETUP.md
├── PHASE-2-DATABASE.md
├── PHASE-3-ADMIN.md
├── PHASE-4-FRONTEND.md
├── PHASE-5-SEO.md
├── PHASE-6-DEPLOY.md
│
├── prisma/
│   ├── schema.prisma
│   └── seed.ts
│
├── src/
│   ├── app/
│   │   ├── (admin)/
│   │   │   ├── layout.tsx
│   │   │   └── admin/
│   │   │       ├── page.tsx              ← Dashboard
│   │   │       ├── login/page.tsx
│   │   │       ├── posts/page.tsx
│   │   │       ├── posts/new/page.tsx
│   │   │       ├── posts/[id]/page.tsx
│   │   │       ├── pages/page.tsx
│   │   │       ├── pages/new/page.tsx
│   │   │       ├── pages/[id]/page.tsx
│   │   │       ├── services/page.tsx
│   │   │       ├── services/[id]/page.tsx
│   │   │       ├── case-studies/page.tsx
│   │   │       ├── case-studies/[id]/page.tsx
│   │   │       ├── authors/page.tsx
│   │   │       ├── authors/[id]/page.tsx
│   │   │       ├── categories/page.tsx
│   │   │       ├── team/page.tsx
│   │   │       ├── team/[id]/page.tsx
│   │   │       ├── careers/page.tsx
│   │   │       ├── careers/[id]/page.tsx
│   │   │       ├── media/page.tsx
│   │   │       ├── redirects/page.tsx
│   │   │       ├── testimonials/page.tsx
│   │   │       ├── settings/page.tsx
│   │   │       └── users/page.tsx
│   │   │
│   │   ├── (public)/
│   │   │   ├── layout.tsx
│   │   │   ├── page.tsx
│   │   │   ├── about/page.tsx
│   │   │   ├── services/page.tsx
│   │   │   ├── services/[slug]/page.tsx
│   │   │   ├── case-studies/page.tsx
│   │   │   ├── case-studies/[slug]/page.tsx
│   │   │   ├── blog/page.tsx
│   │   │   ├── blog/[slug]/page.tsx
│   │   │   ├── authors/[slug]/page.tsx
│   │   │   ├── contact/page.tsx
│   │   │   ├── careers/page.tsx
│   │   │   └── [...slug]/page.tsx
│   │   │
│   │   ├── api/
│   │   │   ├── auth/[...nextauth]/route.ts
│   │   │   ├── contact/route.ts
│   │   │   ├── og/route.tsx
│   │   │   ├── uploadthing/route.ts
│   │   │   └── admin/
│   │   │       └── [all collections]/route.ts
│   │   │
│   │   ├── sitemap.ts
│   │   ├── robots.ts
│   │   └── not-found.tsx
│   │
│   ├── components/
│   │   ├── admin/layout/
│   │   ├── admin/ui/
│   │   ├── public/layout/
│   │   ├── public/sections/
│   │   ├── public/ui/
│   │   └── shared/
│   │
│   ├── lib/
│   │   ├── db.ts
│   │   ├── auth.ts
│   │   ├── utils.ts
│   │   ├── uploadthing.ts
│   │   ├── seo.ts
│   │   ├── tiptap.ts
│   │   └── validations/
│   │
│   ├── middleware.ts
│   ├── styles/globals.css
│   └── types/index.ts
│
├── public/
│   ├── llms.txt
│   ├── llms-full.txt
│   └── images/
│
├── next.config.ts
├── tailwind.config.ts
└── .env.local
```

---

## 🎨 Design System

### Brand Colors
```css
:root {
  --color-primary-50:  #eef4ff;
  --color-primary-500: #3366ff;
  --color-primary-600: #1a44f5;   /* main CTA */
  --color-primary-700: #1333e1;   /* hover */
  --color-primary-900: #182a8f;
  --color-primary-950: #0c1452;   /* admin sidebar bg */

  --color-accent-400:  #22d3ee;
  --color-accent-500:  #06b6d4;   /* main accent */

  --color-neutral-50:  #f8fafc;
  --color-neutral-100: #f1f5f9;
  --color-neutral-200: #e2e8f0;
  --color-neutral-400: #94a3b8;
  --color-neutral-500: #64748b;
  --color-neutral-600: #475569;
  --color-neutral-700: #334155;
  --color-neutral-800: #1e293b;
  --color-neutral-900: #0f172a;
  --color-neutral-950: #020617;

  --color-success: #10b981;
  --color-warning: #f59e0b;
  --color-error:   #ef4444;

  --shadow-card:       0 1px 3px rgba(15,23,42,0.04), 0 6px 16px rgba(15,23,42,0.06);
  --shadow-card-hover: 0 4px 12px rgba(15,23,42,0.06), 0 12px 32px rgba(15,23,42,0.1);
  --shadow-nav:        0 1px 3px rgba(15,23,42,0.05), 0 4px 12px rgba(15,23,42,0.04);
}
```

### Typography
- **Display/Headings:** Outfit — loaded via `next/font/google`
- **Body/UI:** Source Sans 3 — loaded via `next/font/google`
- **NEVER:** Inter, Roboto, Arial, system fonts

---

## ⚙️ Absolute Rules

1. TypeScript strict — **never `any`**
2. Server Components by default — `'use client'` only when needed
3. **Never** `pages/` router — App Router only
4. **Never** raw SQL — Prisma only
5. **Never** hardcode secrets — always `process.env.*`
6. **Never** Lorem Ipsum — realistic placeholder content
7. Zod validation on every form and API route
8. Every admin API route checks `auth()` first
9. All API responses: `{ success: boolean, data?: T, error?: string }`
10. `npm run build` must pass zero errors before phase complete
11. List queries always: `where: { deletedAt: null }`
12. All images: `next/image` with `width`, `height`, `sizes` always set
13. No `console.log` in committed code

---

## 🔑 Environment Variables

```env
DATABASE_URL="postgresql://..."
DIRECT_URL="postgresql://..."
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET=""
UPLOADTHING_SECRET="sk_live_..."
UPLOADTHING_APP_ID="..."
RESEND_API_KEY="re_..."
CONTACT_FROM_EMAIL="noreply@alphagate.in"
CONTACT_TO_EMAIL="info@alphagate.in"
NEXT_PUBLIC_SITE_URL="https://alphagate.in"
NEXT_PUBLIC_SITE_NAME="AlphaGate"
NEXT_PUBLIC_GA_ID=""
GOOGLE_SITE_VERIFICATION=""
```

---

## ✅ Phase Completion Protocol

Each phase has a checklist. Codex must:
1. Complete every checklist item
2. `npm run build` — zero errors
3. `npm run lint` — zero errors
4. `npx tsc --noEmit` — zero errors
5. **STOP. Wait for human approval before next phase.**
