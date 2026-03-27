# PHASE 3 — Admin Dashboard UI
# Dark, premium custom admin built with shadcn/ui

> Read AGENTS.md first. All rules apply.
> Prerequisite: Phase 2 complete and approved.
> This phase: Complete admin UI — layout, all collection pages, editors, settings.
> Do NOT touch public pages or SEO files.
> Stop condition: Checklist complete + build passes. Wait for approval.

---

## 3.0 — Admin Design Philosophy

The admin is a **dark-first** professional dashboard. Think Linear or Vercel's dashboard — 
clean, fast, minimal chrome, maximum content. Every pixel serves a function.

**Color roles:**
- Sidebar: `#0c1452` (primary-950) — deep navy, brand-anchored
- Main background: `#0f172a` (neutral-900) — dark slate
- Cards/panels: `#1e293b` (neutral-800) — elevated surface
- Borders: `#334155` (neutral-700) — subtle separation
- Primary text: `#f1f5f9` (neutral-100)
- Muted text: `#94a3b8` (neutral-400)
- Accent: `#1a44f5` (primary-600) — active states, CTAs

---

## 3.1 — Admin CSS Variables

Create `src/app/(admin)/admin.css`:

```css
/* Admin-scoped CSS variables */
[data-admin="true"] {
  --admin-sidebar-bg:       #0c1452;
  --admin-sidebar-border:   #182a8f;
  --admin-sidebar-text:     #bcd4ff;
  --admin-sidebar-muted:    #5990ff;
  --admin-sidebar-hover:    rgba(255,255,255,0.06);
  --admin-sidebar-active:   #1a44f5;

  --admin-bg:               #0f172a;
  --admin-bg-card:          #1e293b;
  --admin-bg-elevated:      #334155;
  --admin-border:           #334155;
  --admin-border-subtle:    #1e293b;

  --admin-text:             #f1f5f9;
  --admin-text-secondary:   #94a3b8;
  --admin-text-muted:       #475569;

  --admin-accent:           #06b6d4;
  --admin-primary:          #1a44f5;
  --admin-primary-hover:    #1333e1;

  --admin-success:          #10b981;
  --admin-warning:          #f59e0b;
  --admin-error:            #ef4444;
}
```

---

## 3.2 — Admin Root Layout (`src/app/(admin)/layout.tsx`)

```typescript
import type { Metadata } from 'next'
import { Outfit, Source_Sans_3 } from 'next/font/google'
import '@/styles/globals.css'
import './admin.css'
import { Toaster } from '@/components/ui/toaster'

const outfit = Outfit({ subsets: ['latin'], variable: '--font-display', display: 'swap' })
const sourceSans = Source_Sans_3({ subsets: ['latin'], variable: '--font-body', display: 'swap' })

export const metadata: Metadata = {
  title: { template: '%s — AlphaGate Control', default: 'AlphaGate Control' },
  robots: { index: false, follow: false },  // Never index admin
}

export default function AdminRootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-admin="true" suppressHydrationWarning>
      <body className={`${outfit.variable} ${sourceSans.variable} bg-[var(--admin-bg)] text-[var(--admin-text)]`}>
        {children}
        <Toaster />
      </body>
    </html>
  )
}
```

---

## 3.3 — Admin Shell Component (`src/components/admin/layout/AdminShell.tsx`)

This wraps every admin page (except login):

```
┌──────────────────────────────────────────────────────────────┐
│                      AdminShell                              │
├────────────────┬─────────────────────────────────────────────┤
│                │  AdminTopBar (h-16, sticky)                 │
│  AdminSidebar  ├─────────────────────────────────────────────┤
│  (w-[280px])   │                                             │
│  fixed         │  <children />                               │
│  full height   │  (scrollable, p-8)                          │
│                │                                             │
└────────────────┴─────────────────────────────────────────────┘
```

```tsx
'use client'
import { useState } from 'react'
import { AdminSidebar } from './AdminSidebar'
import { AdminTopBar } from './AdminTopBar'

interface AdminShellProps {
  children: React.ReactNode
  title: string
  breadcrumbs?: { label: string; href?: string }[]
}

export function AdminShell({ children, title, breadcrumbs }: AdminShellProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <div className="flex h-screen overflow-hidden">
      <AdminSidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="flex flex-col flex-1 overflow-hidden lg:ml-[280px]">
        <AdminTopBar
          title={title}
          breadcrumbs={breadcrumbs}
          onMenuClick={() => setSidebarOpen(true)}
        />
        <main className="flex-1 overflow-y-auto p-6 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  )
}
```

---

## 3.4 — Sidebar (`src/components/admin/layout/AdminSidebar.tsx`)

```tsx
'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { signOut, useSession } from 'next-auth/react'
import { Sheet, SheetContent } from '@/components/ui/sheet'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import {
  FileText, BookOpen, Briefcase, BarChart2, Users, Tag,
  UserCircle, Award, Image, ArrowLeftRight, MessageSquare,
  Settings, User, LogOut, Plus, ExternalLink,
  type LucideIcon,
} from 'lucide-react'
import { cn } from '@/lib/utils'

interface NavItem {
  label: string
  href: string
  icon: LucideIcon
  badge?: number
}

interface NavGroup {
  label: string
  items: NavItem[]
}

const navGroups: NavGroup[] = [
  {
    label: 'Content',
    items: [
      { label: 'Posts',        href: '/admin/posts',        icon: FileText },
      { label: 'Pages',        href: '/admin/pages',        icon: BookOpen },
      { label: 'Services',     href: '/admin/services',     icon: Briefcase },
      { label: 'Case Studies', href: '/admin/case-studies', icon: BarChart2 },
    ],
  },
  {
    label: 'People',
    items: [
      { label: 'Authors',     href: '/admin/authors',      icon: UserCircle },
      { label: 'Categories',  href: '/admin/categories',   icon: Tag },
      { label: 'Team Members', href: '/admin/team',        icon: Users },
      { label: 'Careers',     href: '/admin/careers',      icon: Award },
    ],
  },
  {
    label: 'Media & Config',
    items: [
      { label: 'Media Library',  href: '/admin/media',        icon: Image },
      { label: 'Testimonials',   href: '/admin/testimonials', icon: MessageSquare },
      { label: 'Redirects',      href: '/admin/redirects',    icon: ArrowLeftRight },
      { label: 'Users',          href: '/admin/users',        icon: User },
      { label: 'Settings',       href: '/admin/settings',     icon: Settings },
    ],
  },
]

const quickCreate = [
  { label: 'New Post',         href: '/admin/posts/new' },
  { label: 'New Page',         href: '/admin/pages/new' },
  { label: 'New Case Study',   href: '/admin/case-studies/new' },
]

function SidebarContent() {
  const pathname = usePathname()
  const { data: session } = useSession()

  return (
    <div className="flex flex-col h-full bg-[var(--admin-sidebar-bg)]">
      {/* Logo */}
      <div className="flex items-center gap-3 px-6 py-5 border-b border-[var(--admin-sidebar-border)]">
        <div className="w-8 h-8 rounded-lg bg-primary-600 flex items-center justify-center text-white font-bold font-display text-lg">
          α
        </div>
        <div>
          <p className="text-[var(--admin-text)] font-semibold font-display text-sm leading-none">
            AlphaGate Control
          </p>
          <p className="text-[var(--admin-sidebar-muted)] text-[11px] mt-0.5">
            alphagate.in
          </p>
        </div>
      </div>

      {/* Quick Create */}
      <div className="px-4 pt-4 pb-2">
        <p className="text-[10px] font-semibold uppercase tracking-widest text-[var(--admin-sidebar-muted)] px-2 mb-2">
          Quick Create
        </p>
        <div className="space-y-0.5">
          {quickCreate.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="flex items-center gap-2 px-2 py-1.5 rounded-md text-xs text-[var(--admin-sidebar-text)] hover:bg-[var(--admin-sidebar-hover)] hover:text-white transition-colors"
            >
              <Plus className="w-3 h-3" />
              {item.label}
            </Link>
          ))}
        </div>
      </div>

      {/* Nav Groups */}
      <nav className="flex-1 overflow-y-auto px-4 py-2 space-y-1">
        {navGroups.map((group) => (
          <div key={group.label} className="mb-4">
            <p className="text-[10px] font-semibold uppercase tracking-widest text-[var(--admin-sidebar-muted)] px-2 mb-1 mt-3">
              {group.label}
            </p>
            {group.items.map((item) => {
              const isActive = pathname === item.href || pathname.startsWith(item.href + '/')
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    'flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors',
                    isActive
                      ? 'bg-[var(--admin-sidebar-active)] text-white font-medium'
                      : 'text-[var(--admin-sidebar-text)] hover:bg-[var(--admin-sidebar-hover)] hover:text-white'
                  )}
                >
                  <item.icon className="w-4 h-4 shrink-0" />
                  {item.label}
                </Link>
              )
            })}
          </div>
        ))}
      </nav>

      {/* User */}
      <div className="px-4 py-4 border-t border-[var(--admin-sidebar-border)]">
        <div className="flex items-center gap-3 px-2 py-2 rounded-lg">
          <Avatar className="w-7 h-7">
            <AvatarFallback className="bg-primary-700 text-white text-xs">
              {session?.user?.name?.charAt(0) ?? 'A'}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-medium text-[var(--admin-text)] truncate">
              {session?.user?.name ?? 'Admin'}
            </p>
            <p className="text-[10px] text-[var(--admin-text-muted)] truncate">
              {session?.user?.email ?? ''}
            </p>
          </div>
        </div>
        <div className="mt-2 space-y-0.5">
          <Link
            href="/"
            target="_blank"
            className="flex items-center gap-2 px-2 py-1.5 rounded-md text-xs text-[var(--admin-sidebar-text)] hover:bg-[var(--admin-sidebar-hover)] hover:text-white transition-colors"
          >
            <ExternalLink className="w-3 h-3" />
            View Website
          </Link>
          <button
            onClick={() => signOut({ callbackUrl: '/admin/login' })}
            className="w-full flex items-center gap-2 px-2 py-1.5 rounded-md text-xs text-[var(--admin-sidebar-text)] hover:bg-red-500/10 hover:text-red-400 transition-colors"
          >
            <LogOut className="w-3 h-3" />
            Sign Out
          </button>
        </div>
      </div>
    </div>
  )
}

export function AdminSidebar({
  open,
  onClose,
}: {
  open: boolean
  onClose: () => void
}) {
  return (
    <>
      {/* Desktop sidebar */}
      <div className="hidden lg:flex lg:flex-col lg:fixed lg:inset-y-0 lg:w-[280px] lg:z-50 border-r border-[var(--admin-border-subtle)]">
        <SidebarContent />
      </div>

      {/* Mobile sidebar (Sheet) */}
      <Sheet open={open} onOpenChange={onClose}>
        <SheetContent side="left" className="w-[280px] p-0 bg-[var(--admin-sidebar-bg)] border-[var(--admin-sidebar-border)]">
          <SidebarContent />
        </SheetContent>
      </Sheet>
    </>
  )
}
```

---

## 3.5 — Top Bar (`src/components/admin/layout/AdminTopBar.tsx`)

```tsx
import { Menu, Search } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { AdminBreadcrumb } from './AdminBreadcrumb'

interface AdminTopBarProps {
  title: string
  breadcrumbs?: { label: string; href?: string }[]
  onMenuClick: () => void
}

export function AdminTopBar({ title, breadcrumbs, onMenuClick }: AdminTopBarProps) {
  return (
    <header className="sticky top-0 z-40 flex items-center h-16 px-6 border-b border-[var(--admin-border-subtle)] bg-[var(--admin-bg)]/90 backdrop-blur-md">
      {/* Mobile menu button */}
      <Button
        variant="ghost"
        size="icon"
        className="mr-3 lg:hidden text-[var(--admin-text-secondary)]"
        onClick={onMenuClick}
      >
        <Menu className="w-5 h-5" />
      </Button>

      {/* Breadcrumb */}
      <div className="flex-1">
        {breadcrumbs ? (
          <AdminBreadcrumb items={breadcrumbs} />
        ) : (
          <h1 className="text-sm font-semibold text-[var(--admin-text)]">{title}</h1>
        )}
      </div>

      {/* Right actions */}
      <div className="flex items-center gap-2">
        <Button
          variant="ghost"
          size="sm"
          className="text-[var(--admin-text-secondary)] hidden sm:flex"
        >
          <Search className="w-4 h-4 mr-2" />
          <span className="text-xs">Search</span>
          <kbd className="ml-2 text-[10px] bg-[var(--admin-bg-card)] px-1.5 py-0.5 rounded border border-[var(--admin-border)]">
            ⌘K
          </kbd>
        </Button>
      </div>
    </header>
  )
}
```

---

## 3.6 — Dashboard Page (`src/app/(admin)/admin/page.tsx`)

```tsx
import { auth } from '@/lib/auth'
import { redirect } from 'next/navigation'
import { prisma } from '@/lib/db'
import { AdminShell } from '@/components/admin/layout/AdminShell'
import { formatDate } from '@/lib/utils'
import { FileText, Briefcase, BarChart2, Users } from 'lucide-react'
import Link from 'next/link'

export const metadata = { title: 'Dashboard' }

export default async function DashboardPage() {
  const session = await auth()
  if (!session) redirect('/admin/login')

  // Fetch counts + recent items in parallel
  const [
    postCount, draftPostCount,
    serviceCount, caseStudyCount,
    recentPosts, recentCaseStudies,
    unreadContacts,
  ] = await Promise.all([
    prisma.post.count({ where: { deletedAt: null } }),
    prisma.post.count({ where: { deletedAt: null, status: 'DRAFT' } }),
    prisma.service.count({ where: { deletedAt: null } }),
    prisma.caseStudy.count({ where: { deletedAt: null } }),
    prisma.post.findMany({
      where: { deletedAt: null },
      orderBy: { updatedAt: 'desc' },
      take: 5,
      select: { id: true, title: true, status: true, updatedAt: true },
    }),
    prisma.caseStudy.findMany({
      where: { deletedAt: null },
      orderBy: { updatedAt: 'desc' },
      take: 5,
      select: { id: true, title: true, status: true, updatedAt: true },
    }),
    prisma.contactSubmission.count({ where: { isRead: false } }),
  ])

  const stats = [
    { label: 'Total Posts', value: postCount, sub: `${draftPostCount} drafts`, icon: FileText, href: '/admin/posts' },
    { label: 'Services', value: serviceCount, sub: 'All published', icon: Briefcase, href: '/admin/services' },
    { label: 'Case Studies', value: caseStudyCount, sub: 'Portfolio items', icon: BarChart2, href: '/admin/case-studies' },
    { label: 'New Inquiries', value: unreadContacts, sub: 'Unread contacts', icon: Users, href: '/admin/settings' },
  ]

  const firstName = session.user?.name?.split(' ')[0] ?? 'there'

  return (
    <AdminShell title="Dashboard">
      {/* Welcome banner */}
      <div className="rounded-xl bg-gradient-to-r from-primary-950 to-primary-900 border border-primary-800 px-6 py-5 mb-8">
        <p className="text-white font-display font-semibold text-xl">
          Good to see you, {firstName} 👋
        </p>
        <p className="text-primary-200 text-sm mt-1">
          {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}
        </p>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((stat) => (
          <Link
            key={stat.label}
            href={stat.href}
            className="bg-[var(--admin-bg-card)] border border-[var(--admin-border-subtle)] rounded-xl p-5 hover:border-[var(--admin-border)] transition-colors group"
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs text-[var(--admin-text-secondary)]">{stat.label}</span>
              <stat.icon className="w-4 h-4 text-[var(--admin-text-muted)] group-hover:text-primary-400 transition-colors" />
            </div>
            <p className="text-3xl font-bold font-display text-[var(--admin-text)]">
              {stat.value}
            </p>
            <p className="text-xs text-[var(--admin-text-muted)] mt-1">{stat.sub}</p>
          </Link>
        ))}
      </div>

      {/* Main grid */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Recent Posts */}
        <div className="lg:col-span-2 bg-[var(--admin-bg-card)] border border-[var(--admin-border-subtle)] rounded-xl p-6">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-sm font-semibold text-[var(--admin-text)]">Recent Posts</h2>
            <Link href="/admin/posts" className="text-xs text-primary-400 hover:text-primary-300">
              View all →
            </Link>
          </div>
          <div className="space-y-1">
            {recentPosts.length === 0 && (
              <p className="text-sm text-[var(--admin-text-muted)] py-4 text-center">No posts yet</p>
            )}
            {recentPosts.map((post) => (
              <Link
                key={post.id}
                href={`/admin/posts/${post.id}`}
                className="flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-[var(--admin-bg-elevated)] transition-colors group"
              >
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-[var(--admin-text)] truncate group-hover:text-white">
                    {post.title}
                  </p>
                </div>
                <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${
                  post.status === 'PUBLISHED'
                    ? 'bg-emerald-500/10 text-emerald-400'
                    : post.status === 'DRAFT'
                    ? 'bg-amber-500/10 text-amber-400'
                    : 'bg-neutral-500/10 text-neutral-400'
                }`}>
                  {post.status.toLowerCase()}
                </span>
                <span className="text-xs text-[var(--admin-text-muted)] shrink-0">
                  {formatDate(post.updatedAt)}
                </span>
              </Link>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-[var(--admin-bg-card)] border border-[var(--admin-border-subtle)] rounded-xl p-6">
          <h2 className="text-sm font-semibold text-[var(--admin-text)] mb-5">Quick Actions</h2>
          <div className="space-y-2">
            {[
              { label: '+ New Post',        href: '/admin/posts/new' },
              { label: '+ New Page',        href: '/admin/pages/new' },
              { label: '+ New Service',     href: '/admin/services' },
              { label: '+ New Case Study',  href: '/admin/case-studies/new' },
            ].map((action) => (
              <Link
                key={action.href}
                href={action.href}
                className="block w-full px-4 py-2.5 rounded-lg bg-[var(--admin-bg-elevated)] hover:bg-primary-900 text-sm text-[var(--admin-text)] hover:text-white transition-colors text-left"
              >
                {action.label}
              </Link>
            ))}
          </div>
          <div className="mt-4 pt-4 border-t border-[var(--admin-border-subtle)]">
            <Link
              href="/"
              target="_blank"
              className="flex items-center gap-2 text-xs text-[var(--admin-text-muted)] hover:text-[var(--admin-text)] transition-colors"
            >
              View live website ↗
            </Link>
          </div>
        </div>
      </div>
    </AdminShell>
  )
}
```

---

## 3.7 — Reusable Admin UI Components

### `src/components/admin/ui/StatusBadge.tsx`
```tsx
import { cn } from '@/lib/utils'

type Status = 'DRAFT' | 'PUBLISHED' | 'ARCHIVED' | 'OPEN' | 'CLOSED'

const styles: Record<Status, string> = {
  PUBLISHED: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
  DRAFT:     'bg-amber-500/10 text-amber-400 border-amber-500/20',
  ARCHIVED:  'bg-neutral-500/10 text-neutral-400 border-neutral-500/20',
  OPEN:      'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
  CLOSED:    'bg-neutral-500/10 text-neutral-400 border-neutral-500/20',
}

export function StatusBadge({ status }: { status: Status }) {
  return (
    <span className={cn(
      'inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-medium border capitalize',
      styles[status]
    )}>
      {status.toLowerCase()}
    </span>
  )
}
```

### `src/components/admin/ui/EmptyState.tsx`
```tsx
import { type LucideIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import Link from 'next/link'

interface EmptyStateProps {
  icon: LucideIcon
  title: string
  description: string
  action?: { label: string; href: string }
}

export function EmptyState({ icon: Icon, title, description, action }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-24 text-center">
      <div className="w-14 h-14 rounded-2xl bg-[var(--admin-bg-elevated)] flex items-center justify-center mb-4">
        <Icon className="w-7 h-7 text-[var(--admin-text-muted)]" />
      </div>
      <h3 className="text-base font-semibold text-[var(--admin-text)] mb-1">{title}</h3>
      <p className="text-sm text-[var(--admin-text-secondary)] mb-6 max-w-xs">{description}</p>
      {action && (
        <Button asChild size="sm" className="bg-primary-600 hover:bg-primary-700 text-white">
          <Link href={action.href}>{action.label}</Link>
        </Button>
      )}
    </div>
  )
}
```

### `src/components/admin/ui/TableSkeleton.tsx`
```tsx
import { Skeleton } from '@/components/ui/skeleton'

export function TableSkeleton({ rows = 5, cols = 4 }: { rows?: number; cols?: number }) {
  return (
    <div className="space-y-2">
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="flex items-center gap-4 p-3">
          {Array.from({ length: cols }).map((_, j) => (
            <Skeleton
              key={j}
              className="h-4 rounded bg-[var(--admin-bg-elevated)]"
              style={{ width: j === 0 ? '40%' : `${100 / (cols * 2)}%` }}
            />
          ))}
        </div>
      ))}
    </div>
  )
}
```

### `src/components/admin/ui/SeoPanel.tsx`
```tsx
'use client'
import { useState } from 'react'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'

interface SeoPanelProps {
  metaTitle: string
  metaDescription: string
  ogTitle: string
  slug: string
  onChange: (field: string, value: string) => void
}

export function SeoPanel({ metaTitle, metaDescription, ogTitle, slug, onChange }: SeoPanelProps) {
  const baseUrl = 'https://alphagate.in'
  const previewTitle = metaTitle || 'Page Title'
  const previewDesc = metaDescription || 'Page description will appear here...'

  return (
    <div className="space-y-4">
      {/* Google Preview */}
      <div className="bg-[var(--admin-bg)] rounded-lg p-4 border border-[var(--admin-border-subtle)]">
        <p className="text-[10px] text-[var(--admin-text-muted)] uppercase tracking-wider mb-3">
          Google Preview
        </p>
        <p className="text-[#8ab4f8] text-sm leading-snug line-clamp-1">{previewTitle}</p>
        <p className="text-[#4fa74f] text-xs mt-0.5">{baseUrl}/{slug}</p>
        <p className="text-[#bdc1c6] text-xs mt-1 line-clamp-2">{previewDesc}</p>
      </div>

      <div>
        <Label className="text-xs text-[var(--admin-text-secondary)]">
          Meta Title <span className="ml-1 text-[var(--admin-text-muted)]">({metaTitle.length}/60)</span>
        </Label>
        <Input
          value={metaTitle}
          onChange={(e) => onChange('metaTitle', e.target.value)}
          maxLength={60}
          placeholder="Override page title for search..."
          className="mt-1 bg-[var(--admin-bg)] border-[var(--admin-border)] text-[var(--admin-text)] text-sm"
        />
      </div>

      <div>
        <Label className="text-xs text-[var(--admin-text-secondary)]">
          Meta Description <span className="ml-1 text-[var(--admin-text-muted)]">({metaDescription.length}/160)</span>
        </Label>
        <Textarea
          value={metaDescription}
          onChange={(e) => onChange('metaDescription', e.target.value)}
          maxLength={160}
          rows={3}
          placeholder="Search result description..."
          className="mt-1 bg-[var(--admin-bg)] border-[var(--admin-border)] text-[var(--admin-text)] text-sm resize-none"
        />
      </div>

      <div>
        <Label className="text-xs text-[var(--admin-text-secondary)]">
          OG Title (for social & Discover)
          <span className="ml-1 text-[var(--admin-text-muted)]">({ogTitle.length}/90)</span>
        </Label>
        <Input
          value={ogTitle}
          onChange={(e) => onChange('ogTitle', e.target.value)}
          maxLength={90}
          placeholder="More engaging title for social sharing..."
          className="mt-1 bg-[var(--admin-bg)] border-[var(--admin-border)] text-[var(--admin-text)] text-sm"
        />
        <p className="text-[10px] text-[var(--admin-text-muted)] mt-1">
          Can be more curiosity-driven than the meta title. Used by Google Discover.
        </p>
      </div>
    </div>
  )
}
```

### `src/components/admin/ui/SlugInput.tsx`
```tsx
'use client'
import { useState, useEffect } from 'react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Lock, Unlock } from 'lucide-react'

interface SlugInputProps {
  value: string
  title: string
  onChange: (slug: string) => void
  prefix?: string  // e.g. "alphagate.in/blog/"
}

function toSlug(str: string): string {
  return str.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '')
}

export function SlugInput({ value, title, onChange, prefix = 'alphagate.in/' }: SlugInputProps) {
  const [locked, setLocked] = useState(!!value)

  useEffect(() => {
    if (!locked) onChange(toSlug(title))
  }, [title, locked])

  return (
    <div>
      <div className="flex items-center gap-2">
        <span className="text-xs text-[var(--admin-text-muted)] shrink-0">{prefix}</span>
        <div className="relative flex-1">
          <Input
            value={value}
            onChange={(e) => onChange(toSlug(e.target.value))}
            disabled={!locked && !value}
            className="bg-[var(--admin-bg)] border-[var(--admin-border)] text-[var(--admin-text)] text-sm pr-9"
            placeholder="auto-generated-slug"
          />
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="absolute right-1 top-1/2 -translate-y-1/2 h-6 w-6 text-[var(--admin-text-muted)]"
            onClick={() => setLocked(!locked)}
            title={locked ? 'Unlock to auto-generate' : 'Lock slug'}
          >
            {locked ? <Lock className="w-3 h-3" /> : <Unlock className="w-3 h-3" />}
          </Button>
        </div>
      </div>
    </div>
  )
}
```

---

## 3.8 — Collection Page Template

All listing pages use this exact structure. Example: Posts.

### `src/app/(admin)/admin/posts/page.tsx`
```tsx
import { auth } from '@/lib/auth'
import { redirect } from 'next/navigation'
import { prisma } from '@/lib/db'
import { AdminShell } from '@/components/admin/layout/AdminShell'
import { StatusBadge } from '@/components/admin/ui/StatusBadge'
import { EmptyState } from '@/components/admin/ui/EmptyState'
import { Button } from '@/components/ui/button'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { FileText, Pencil, Trash2, Plus } from 'lucide-react'
import Link from 'next/link'
import { formatDate } from '@/lib/utils'

export const metadata = { title: 'Posts' }

export default async function PostsPage() {
  const session = await auth()
  if (!session) redirect('/admin/login')

  const posts = await prisma.post.findMany({
    where: { deletedAt: null },
    orderBy: { updatedAt: 'desc' },
    include: {
      author:   { select: { name: true } },
      category: { select: { name: true } },
    },
  })

  return (
    <AdminShell
      title="Posts"
      breadcrumbs={[{ label: 'Posts' }]}
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-bold font-display text-[var(--admin-text)]">Posts</h1>
          <p className="text-sm text-[var(--admin-text-secondary)] mt-0.5">
            {posts.length} total · {posts.filter(p => p.status === 'PUBLISHED').length} published
          </p>
        </div>
        <Button asChild className="bg-primary-600 hover:bg-primary-700 text-white">
          <Link href="/admin/posts/new">
            <Plus className="w-4 h-4 mr-2" />
            New Post
          </Link>
        </Button>
      </div>

      {/* Table */}
      {posts.length === 0 ? (
        <EmptyState
          icon={FileText}
          title="No posts yet"
          description="Create your first blog post to start sharing insights."
          action={{ label: 'Create First Post', href: '/admin/posts/new' }}
        />
      ) : (
        <div className="bg-[var(--admin-bg-card)] border border-[var(--admin-border-subtle)] rounded-xl overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow className="border-[var(--admin-border-subtle)] hover:bg-transparent">
                <TableHead className="text-[var(--admin-text-muted)] text-xs font-medium">Title</TableHead>
                <TableHead className="text-[var(--admin-text-muted)] text-xs font-medium">Status</TableHead>
                <TableHead className="text-[var(--admin-text-muted)] text-xs font-medium">Category</TableHead>
                <TableHead className="text-[var(--admin-text-muted)] text-xs font-medium">Author</TableHead>
                <TableHead className="text-[var(--admin-text-muted)] text-xs font-medium">Modified</TableHead>
                <TableHead className="w-20" />
              </TableRow>
            </TableHeader>
            <TableBody>
              {posts.map((post) => (
                <TableRow
                  key={post.id}
                  className="border-[var(--admin-border-subtle)] hover:bg-[var(--admin-bg-elevated)] group"
                >
                  <TableCell>
                    <Link
                      href={`/admin/posts/${post.id}`}
                      className="text-sm font-medium text-[var(--admin-text)] hover:text-white line-clamp-1"
                    >
                      {post.title}
                    </Link>
                  </TableCell>
                  <TableCell>
                    <StatusBadge status={post.status} />
                  </TableCell>
                  <TableCell className="text-xs text-[var(--admin-text-secondary)]">
                    {post.category?.name ?? '—'}
                  </TableCell>
                  <TableCell className="text-xs text-[var(--admin-text-secondary)]">
                    {post.author.name}
                  </TableCell>
                  <TableCell className="text-xs text-[var(--admin-text-muted)]">
                    {formatDate(post.updatedAt)}
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <Button variant="ghost" size="icon" className="h-7 w-7 text-[var(--admin-text-secondary)]" asChild>
                        <Link href={`/admin/posts/${post.id}`}>
                          <Pencil className="w-3.5 h-3.5" />
                        </Link>
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}
    </AdminShell>
  )
}
```

**Apply this exact same pattern to all other collection listing pages:**
- pages, services, case-studies, authors, categories, team, careers, testimonials, redirects, users

Adjust columns and fields per collection (see Phase A reference from earlier).

---

## 3.9 — Editor Page Template

### `src/app/(admin)/admin/posts/[id]/page.tsx`

Two-column editor layout:
- Left 65%: Title + Rich text editor + Excerpt + Featured image
- Right 35%: Status, SEO panel, Slug, Relations (Author, Category), Timestamps

```tsx
// Server component that fetches the post, passes to PostEditor client component
import { prisma } from '@/lib/db'
import { auth } from '@/lib/auth'
import { redirect, notFound } from 'next/navigation'
import { PostEditor } from '@/components/admin/forms/PostEditor'
import { AdminShell } from '@/components/admin/layout/AdminShell'

export default async function EditPostPage({ params }: { params: { id: string } }) {
  const session = await auth()
  if (!session) redirect('/admin/login')

  const isNew = params.id === 'new'
  const post = isNew ? null : await prisma.post.findUnique({
    where: { id: params.id, deletedAt: null },
    include: { author: true, category: true },
  })

  if (!isNew && !post) notFound()

  const [authors, categories] = await Promise.all([
    prisma.author.findMany({ where: { deletedAt: null, isActive: true }, select: { id: true, name: true } }),
    prisma.category.findMany({ select: { id: true, name: true } }),
  ])

  return (
    <AdminShell
      title={isNew ? 'New Post' : post!.title}
      breadcrumbs={[
        { label: 'Posts', href: '/admin/posts' },
        { label: isNew ? 'New Post' : post!.title },
      ]}
    >
      <PostEditor
        post={post}
        authors={authors}
        categories={categories}
      />
    </AdminShell>
  )
}
```

### `src/components/admin/forms/PostEditor.tsx`
```tsx
'use client'
// Client component with all form state
// Fields: title (large input), content (RichTextEditor), excerpt (textarea),
//         featuredImage (FileUpload), status (Select), authorId (Select),
//         categoryId (Select), metaTitle, metaDescription, ogTitle (SeoPanel),
//         slug (SlugInput), tags (comma-separated input)
// Save: PATCH /api/admin/posts/[id] or POST /api/admin/posts
// Uses useToast for success/error feedback
// Action bar: sticky top, "Save Draft" + "Publish/Update" buttons
```

Create similar editor components for:
- PageEditor, ServiceEditor, CaseStudyEditor
- AuthorEditor, TeamMemberEditor, CareerEditor

---

## 3.10 — Login Page (`src/app/(admin)/admin/login/page.tsx`)

```tsx
import { auth } from '@/lib/auth'
import { redirect } from 'next/navigation'
import { LoginForm } from '@/components/admin/forms/LoginForm'

export const metadata = { title: 'Sign In' }

export default async function LoginPage() {
  const session = await auth()
  if (session) redirect('/admin')

  return (
    <div className="min-h-screen bg-[var(--admin-bg)] flex items-center justify-center p-4">
      {/* Background blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-primary-900/30 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-primary-950/50 rounded-full blur-3xl" />
      </div>

      <div className="relative w-full max-w-sm">
        {/* Brand header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-primary-600 text-white font-bold font-display text-2xl mb-4">
            α
          </div>
          <h1 className="text-xl font-bold font-display text-[var(--admin-text)]">
            AlphaGate Control
          </h1>
          <p className="text-sm text-[var(--admin-text-secondary)] mt-1">
            Sign in to your admin panel
          </p>
        </div>

        {/* Form card */}
        <div className="bg-[var(--admin-bg-card)] border border-[var(--admin-border-subtle)] rounded-2xl p-8">
          <LoginForm />
        </div>

        <p className="text-center text-xs text-[var(--admin-text-muted)] mt-6">
          <a href="/" className="hover:text-[var(--admin-text)] transition-colors">
            ← Back to website
          </a>
        </p>
      </div>
    </div>
  )
}
```

`LoginForm` is a client component with email + password fields using react-hook-form + signIn().

---

## 3.11 — Settings Page (`src/app/(admin)/admin/settings/page.tsx`)

Tabbed settings with 4 sections:

**Tab 1 — General:** Site name, tagline, contact email, phone, India address, USA address, social URLs

**Tab 2 — SEO:** Default meta description, default OG image, meta title suffix, Google site verification

**Tab 3 — Integrations:** Google Analytics ID, Resend API key (masked), UploadThing App ID

**Tab 4 — Users & Access:** List of admin users, invite new user form

Fetch all settings from DB (`prisma.setting.findMany()`), group by `group` field, render as form fields, save via `PUT /api/admin/settings`.

---

## 3.12 — Phase 3 Completion Checklist

### Layout
- [ ] `src/app/(admin)/layout.tsx` with admin CSS, Toaster
- [ ] `src/app/(admin)/admin.css` with all admin CSS variables
- [ ] AdminShell component wrapping all pages
- [ ] AdminSidebar with all 14 nav links + Quick Create + User section
- [ ] AdminTopBar with mobile menu button + breadcrumb
- [ ] Mobile: sidebar opens as Sheet overlay at < 1024px

### Dashboard
- [ ] Dashboard page with stats cards (Posts, Services, Case Studies, Inquiries)
- [ ] Recent posts table
- [ ] Quick actions panel
- [ ] Welcome banner with user's first name

### Collection Pages (all 13)
- [ ] Posts listing: title, status badge, category, author, date, edit action
- [ ] Pages listing: title, slug, status, date
- [ ] Services listing: title, icon, order, status
- [ ] Case Studies listing: title, category, client, featured, status
- [ ] Authors listing: avatar, name, email, post count
- [ ] Categories listing: name, slug, post count
- [ ] Team listing: photo, name, role, order
- [ ] Careers listing: title, department, location, status
- [ ] Media library: grid view with hover overlay
- [ ] Testimonials listing: quote preview, author, rating, featured
- [ ] Redirects listing: from, to, type, active
- [ ] Users listing: name, email, role, last login
- [ ] All pages have empty state when no records

### Editor Pages
- [ ] Post editor: title, rich text, excerpt, featured image, status, SEO panel, slug, author, category
- [ ] Page editor: similar to post
- [ ] Service editor: title, icon, descriptions, capabilities, tech stack, FAQs, sub-services
- [ ] Case study editor: all fields including metrics (repeatable), gallery images
- [ ] Author editor: name, bio, social links, expertise tags, avatar
- [ ] Team member editor: name, role, bio, photo, links, order
- [ ] Career editor: title, department, location, type, description, requirements
- [ ] All editors have sticky action bar with Save Draft + Publish buttons
- [ ] SEO panel on posts, pages, services, case studies
- [ ] Slug auto-generation with lock/unlock on posts, pages
- [ ] File upload via UploadThing on all image fields

### Auth
- [ ] Login page (standalone, not in AdminShell)
- [ ] LoginForm client component with email + password + error state
- [ ] Redirect to login if not authenticated
- [ ] Redirect to dashboard if already logged in

### Admin UI Components
- [ ] StatusBadge (PUBLISHED/DRAFT/ARCHIVED/OPEN/CLOSED)
- [ ] EmptyState with icon, title, description, optional action
- [ ] TableSkeleton for loading states
- [ ] SeoPanel with Google preview
- [ ] SlugInput with lock/unlock auto-generation
- [ ] Settings page with 4 tabs, saves to DB

### Quality
- [ ] `npm run build` — zero errors
- [ ] `npm run lint` — zero errors
- [ ] `npx tsc --noEmit` — zero errors
- [ ] No `any` types
- [ ] Admin routes never indexed by search engines (`robots: noindex`)
