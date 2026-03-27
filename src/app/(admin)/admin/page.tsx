import { redirect } from "next/navigation";
import {
  Briefcase,
  FileText,
  FolderTree,
  Inbox,
  Plus,
  Sparkles,
} from "lucide-react";
import Link from "next/link";

import { AdminShell } from "@/components/admin/layout/AdminShell";
import { StatusBadge } from "@/components/admin/ui/StatusBadge";
import { prisma } from "@/lib/db";
import { auth } from "@/lib/auth";
import { formatDate } from "@/lib/utils";

export default async function AdminPage() {
  const session = await auth();
  if (!session?.user) {
    redirect("/admin/login");
  }

  const [
    postCount,
    draftPostCount,
    serviceCount,
    caseStudyCount,
    unreadContacts,
    recentPosts,
    recentCaseStudies,
  ] = await Promise.all([
    prisma.post.count({ where: { deletedAt: null } }),
    prisma.post.count({ where: { deletedAt: null, status: "DRAFT" } }),
    prisma.service.count({ where: { deletedAt: null } }),
    prisma.caseStudy.count({ where: { deletedAt: null } }),
    prisma.contactSubmission.count({ where: { isRead: false } }),
    prisma.post.findMany({
      where: { deletedAt: null },
      orderBy: { updatedAt: "desc" },
      take: 5,
      include: {
        author: { select: { name: true } },
      },
    }),
    prisma.caseStudy.findMany({
      where: { deletedAt: null },
      orderBy: { updatedAt: "desc" },
      take: 5,
      include: {
        category: { select: { name: true } },
      },
    }),
  ]);

  const stats = [
    {
      label: "Posts",
      value: postCount,
      detail: `${draftPostCount} drafts`,
      href: "/admin/posts",
      icon: FileText,
    },
    {
      label: "Services",
      value: serviceCount,
      detail: "Core offerings",
      href: "/admin/services",
      icon: Briefcase,
    },
    {
      label: "Case Studies",
      value: caseStudyCount,
      detail: "Portfolio stories",
      href: "/admin/case-studies",
      icon: FolderTree,
    },
    {
      label: "Inquiries",
      value: unreadContacts,
      detail: "Unread submissions",
      href: "/admin/settings",
      icon: Inbox,
    },
  ];

  const quickActions = [
    { label: "Create a new post", href: "/admin/posts/new" },
    { label: "Add a landing page", href: "/admin/pages/new" },
    { label: "Publish a service update", href: "/admin/services/new" },
    { label: "Draft a fresh case study", href: "/admin/case-studies/new" },
  ];

  const firstName = session.user.name?.split(" ")[0] || "team member";

  return (
    <AdminShell
      title="Dashboard"
      breadcrumbs={[{ label: "Dashboard" }]}
      user={session.user}
    >
      <div className="mb-8 overflow-hidden rounded-[32px] border border-[var(--admin-border-subtle)] bg-[radial-gradient(circle_at_top_left,rgba(34,211,238,0.22),transparent_30%),linear-gradient(135deg,rgba(12,20,82,0.98)_0%,rgba(26,68,245,0.84)_100%)] px-6 py-7 shadow-2xl shadow-black/25 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.22em] text-cyan-100">
              <Sparkles className="h-3.5 w-3.5" />
              AlphaGate Control
            </p>
            <h1 className="font-display text-3xl font-bold text-white lg:text-4xl">
              Good to see you, {firstName}.
            </h1>
            <p className="mt-2 max-w-2xl text-sm text-blue-100/80 lg:text-base">
              Track publishing momentum, spot new inbound leads, and move the
              content pipeline forward from one calm workspace.
            </p>
          </div>
          <div className="rounded-[24px] border border-white/10 bg-black/10 px-4 py-3 text-sm text-blue-100/85 backdrop-blur">
            {new Date().toLocaleDateString("en-US", {
              weekday: "long",
              month: "long",
              day: "numeric",
              year: "numeric",
            })}
          </div>
        </div>
      </div>

      <div className="mb-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <Link
            key={stat.label}
            href={stat.href}
            className="admin-panel group rounded-[28px] p-5 transition-transform duration-200 hover:-translate-y-0.5"
          >
            <div className="mb-5 flex items-center justify-between">
              <span className="text-xs uppercase tracking-[0.2em] text-[var(--admin-text-muted)]">
                {stat.label}
              </span>
              <stat.icon className="h-5 w-5 text-[var(--admin-text-muted)] transition-colors group-hover:text-white" />
            </div>
            <p className="font-display text-4xl font-bold text-[var(--admin-text)]">
              {stat.value}
            </p>
            <p className="mt-2 text-sm text-[var(--admin-text-secondary)]">
              {stat.detail}
            </p>
          </Link>
        ))}
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.4fr_1fr]">
        <div className="admin-panel rounded-[28px] p-5 lg:p-6">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <h2 className="font-display text-lg font-semibold text-[var(--admin-text)]">
                Recent Posts
              </h2>
              <p className="mt-1 text-sm text-[var(--admin-text-secondary)]">
                Most recently edited editorial content.
              </p>
            </div>
            <Link
              href="/admin/posts"
              className="text-xs font-medium text-sky-300 transition-colors hover:text-sky-200"
            >
              View all
            </Link>
          </div>

          <div className="space-y-3">
            {recentPosts.length === 0 ? (
              <p className="rounded-2xl border border-dashed border-[var(--admin-border)] px-4 py-8 text-center text-sm text-[var(--admin-text-muted)]">
                No posts created yet.
              </p>
            ) : (
              recentPosts.map((post) => (
                <Link
                  key={post.id}
                  href={`/admin/posts/${post.id}`}
                  className="flex flex-col gap-3 rounded-[24px] border border-[var(--admin-border-subtle)] bg-black/10 px-4 py-4 transition-colors hover:border-[var(--admin-border)] hover:bg-white/5 lg:flex-row lg:items-center lg:justify-between"
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-[var(--admin-text)]">
                      {post.title}
                    </p>
                    <p className="mt-1 text-xs text-[var(--admin-text-secondary)]">
                      By {post.author.name} • Updated {formatDate(post.updatedAt)}
                    </p>
                  </div>
                  <StatusBadge status={post.status} />
                </Link>
              ))
            )}
          </div>
        </div>

        <div className="space-y-6">
          <div className="admin-panel rounded-[28px] p-5 lg:p-6">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <h2 className="font-display text-lg font-semibold text-[var(--admin-text)]">
                  Quick Actions
                </h2>
                <p className="mt-1 text-sm text-[var(--admin-text-secondary)]">
                  Shortcuts for the most common publishing tasks.
                </p>
              </div>
              <Plus className="h-5 w-5 text-[var(--admin-text-muted)]" />
            </div>
            <div className="space-y-2">
              {quickActions.map((action) => (
                <Link
                  key={action.href}
                  href={action.href}
                  className="flex items-center justify-between rounded-[22px] border border-[var(--admin-border-subtle)] bg-black/10 px-4 py-3 text-sm text-[var(--admin-text-secondary)] transition-colors hover:border-[var(--admin-border)] hover:bg-white/5 hover:text-white"
                >
                  <span>{action.label}</span>
                  <Plus className="h-4 w-4" />
                </Link>
              ))}
            </div>
          </div>

          <div className="admin-panel rounded-[28px] p-5 lg:p-6">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <h2 className="font-display text-lg font-semibold text-[var(--admin-text)]">
                  Case Study Pipeline
                </h2>
                <p className="mt-1 text-sm text-[var(--admin-text-secondary)]">
                  Latest portfolio stories moving through review.
                </p>
              </div>
              <Link
                href="/admin/case-studies"
                className="text-xs font-medium text-sky-300 transition-colors hover:text-sky-200"
              >
                View all
              </Link>
            </div>
            <div className="space-y-3">
              {recentCaseStudies.length === 0 ? (
                <p className="rounded-2xl border border-dashed border-[var(--admin-border)] px-4 py-8 text-center text-sm text-[var(--admin-text-muted)]">
                  No case studies yet.
                </p>
              ) : (
                recentCaseStudies.map((caseStudy) => (
                  <Link
                    key={caseStudy.id}
                    href={`/admin/case-studies/${caseStudy.id}`}
                    className="block rounded-[22px] border border-[var(--admin-border-subtle)] bg-black/10 px-4 py-4 transition-colors hover:border-[var(--admin-border)] hover:bg-white/5"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium text-[var(--admin-text)]">
                          {caseStudy.title}
                        </p>
                        <p className="mt-1 text-xs text-[var(--admin-text-secondary)]">
                          {caseStudy.category?.name || "Uncategorized"} • Updated{" "}
                          {formatDate(caseStudy.updatedAt)}
                        </p>
                      </div>
                      <StatusBadge status={caseStudy.status} />
                    </div>
                  </Link>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </AdminShell>
  );
}
