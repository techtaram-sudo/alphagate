import Link from "next/link";
import { redirect } from "next/navigation";
import { BookOpen, Plus } from "lucide-react";

import { AdminShell } from "@/components/admin/layout/AdminShell";
import { EmptyState } from "@/components/admin/ui/EmptyState";
import { AdminTableActions } from "@/components/admin/ui/AdminTableActions";
import { StatusBadge } from "@/components/admin/ui/StatusBadge";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { buildAdminPreviewHref } from "@/lib/admin-preview";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { formatDate } from "@/lib/utils";

export const metadata = { title: "Pages" };

export default async function PagesPage() {
  const session = await auth();
  if (!session?.user) redirect("/admin/login");

  const pages = await prisma.page.findMany({
    where: { deletedAt: null },
    orderBy: { updatedAt: "desc" },
  });

  return (
    <AdminShell title="Pages" breadcrumbs={[{ label: "Pages" }]} user={session.user}>
      <div className="mb-6 flex items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-[var(--admin-text)]">
            Pages
          </h1>
          <p className="mt-1 text-sm text-[var(--admin-text-secondary)]">
            Static and evergreen site pages.
          </p>
        </div>
        <Button asChild className="bg-[var(--admin-primary)] text-white hover:bg-[var(--admin-primary-hover)]">
          <Link href="/admin/pages/new">
            <Plus className="mr-2 h-4 w-4" />
            New Page
          </Link>
        </Button>
      </div>

      {pages.length === 0 ? (
        <EmptyState
          icon={BookOpen}
          title="No pages created"
          description="Build out evergreen pages like About, Privacy Policy, and campaign landing pages."
          action={{ label: "Create Page", href: "/admin/pages/new" }}
        />
      ) : (
        <div className="admin-panel overflow-hidden rounded-[28px]">
          <Table>
            <TableHeader>
              <TableRow className="border-[var(--admin-border-subtle)] hover:bg-transparent">
                <TableHead>Title</TableHead>
                <TableHead>Slug</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Updated</TableHead>
                <TableHead className="w-24 text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {pages.map((page) => (
                <TableRow
                  key={page.id}
                  className="border-[var(--admin-border-subtle)] hover:bg-white/5"
                >
                  <TableCell className="font-medium text-[var(--admin-text)]">
                    <Link href={`/admin/pages/${page.id}`} className="hover:text-white">
                      {page.title}
                    </Link>
                  </TableCell>
                  <TableCell className="text-[var(--admin-text-secondary)]">
                    {page.path}
                  </TableCell>
                  <TableCell>
                    <StatusBadge status={page.status} />
                  </TableCell>
                  <TableCell className="text-[var(--admin-text-muted)]">
                    {formatDate(page.updatedAt)}
                  </TableCell>
                  <TableCell>
                    <AdminTableActions
                      editHref={`/admin/pages/${page.id}`}
                      previewHref={buildAdminPreviewHref("pages", page.id)}
                      editLabel={`Edit ${page.title}`}
                      previewLabel={`Preview ${page.title}`}
                    />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}
    </AdminShell>
  );
}
