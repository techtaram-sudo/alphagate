import Link from "next/link";
import { redirect } from "next/navigation";
import { FolderTree, Plus, Star } from "lucide-react";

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

export const metadata = { title: "Case Studies" };

export default async function CaseStudiesPage() {
  const session = await auth();
  if (!session?.user) redirect("/admin/login");

  const caseStudies = await prisma.caseStudy.findMany({
    where: { deletedAt: null },
    orderBy: [{ isFeatured: "desc" }, { updatedAt: "desc" }],
    include: {
      category: { select: { name: true } },
    },
  });

  return (
    <AdminShell
      title="Case Studies"
      breadcrumbs={[{ label: "Case Studies" }]}
      user={session.user}
    >
      <div className="mb-6 flex items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-[var(--admin-text)]">
            Case Studies
          </h1>
          <p className="mt-1 text-sm text-[var(--admin-text-secondary)]">
            Client outcomes, launches, and proof points for the sales narrative.
          </p>
        </div>
        <Button asChild className="bg-[var(--admin-primary)] text-white hover:bg-[var(--admin-primary-hover)]">
          <Link href="/admin/case-studies/new">
            <Plus className="mr-2 h-4 w-4" />
            New Case Study
          </Link>
        </Button>
      </div>

      {caseStudies.length === 0 ? (
        <EmptyState
          icon={FolderTree}
          title="No case studies yet"
          description="Document successful launches so the sales team always has fresh proof to reference."
          action={{ label: "Create Case Study", href: "/admin/case-studies/new" }}
        />
      ) : (
        <div className="admin-panel overflow-hidden rounded-[28px]">
          <Table>
            <TableHeader>
              <TableRow className="border-[var(--admin-border-subtle)] hover:bg-transparent">
                <TableHead>Title</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Client</TableHead>
                <TableHead>Featured</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="w-24 text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {caseStudies.map((caseStudy) => (
                <TableRow
                  key={caseStudy.id}
                  className="border-[var(--admin-border-subtle)] hover:bg-white/5"
                >
                  <TableCell className="font-medium text-[var(--admin-text)]">
                    <Link
                      href={`/admin/case-studies/${caseStudy.id}`}
                      className="hover:text-white"
                    >
                      {caseStudy.title}
                    </Link>
                  </TableCell>
                  <TableCell className="text-[var(--admin-text-secondary)]">
                    {caseStudy.category?.name || "—"}
                  </TableCell>
                  <TableCell className="text-[var(--admin-text-secondary)]">
                    {caseStudy.clientName || "—"}
                  </TableCell>
                  <TableCell className="text-[var(--admin-text-secondary)]">
                    {caseStudy.isFeatured ? (
                      <span className="inline-flex items-center gap-1 text-amber-200">
                        <Star className="h-4 w-4 fill-current" />
                        Featured
                      </span>
                    ) : (
                      "—"
                    )}
                  </TableCell>
                  <TableCell>
                    <StatusBadge status={caseStudy.status} />
                  </TableCell>
                  <TableCell>
                    <AdminTableActions
                      editHref={`/admin/case-studies/${caseStudy.id}`}
                      previewHref={buildAdminPreviewHref("case-studies", caseStudy.id)}
                      editLabel={`Edit ${caseStudy.title}`}
                      previewLabel={`Preview ${caseStudy.title}`}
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
