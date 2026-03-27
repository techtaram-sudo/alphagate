import { redirect } from "next/navigation";
import { Tag } from "lucide-react";

import { AdminShell } from "@/components/admin/layout/AdminShell";
import { EmptyState } from "@/components/admin/ui/EmptyState";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";

export const metadata = { title: "Categories" };

export default async function CategoriesPage() {
  const session = await auth();
  if (!session?.user) redirect("/admin/login");

  const categories = await prisma.category.findMany({
    orderBy: { updatedAt: "desc" },
    include: {
      _count: {
        select: {
          posts: true,
          caseStudies: true,
        },
      },
    },
  });

  return (
    <AdminShell
      title="Categories"
      breadcrumbs={[{ label: "Categories" }]}
      user={session.user}
    >
      <div className="mb-6">
        <h1 className="font-display text-2xl font-bold text-[var(--admin-text)]">
          Categories
        </h1>
        <p className="mt-1 text-sm text-[var(--admin-text-secondary)]">
          Shared taxonomy for posts and case studies.
        </p>
      </div>

      {categories.length === 0 ? (
        <EmptyState
          icon={Tag}
          title="No categories created"
          description="Define the taxonomy structure before content volume grows."
        />
      ) : (
        <div className="admin-panel overflow-hidden rounded-[28px]">
          <Table>
            <TableHeader>
              <TableRow className="border-[var(--admin-border-subtle)] hover:bg-transparent">
                <TableHead>Name</TableHead>
                <TableHead>Slug</TableHead>
                <TableHead>Posts</TableHead>
                <TableHead>Case Studies</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {categories.map((category) => (
                <TableRow
                  key={category.id}
                  className="border-[var(--admin-border-subtle)] hover:bg-white/5"
                >
                  <TableCell className="font-medium text-[var(--admin-text)]">
                    {category.name}
                  </TableCell>
                  <TableCell className="text-[var(--admin-text-secondary)]">
                    {category.slug}
                  </TableCell>
                  <TableCell className="text-[var(--admin-text-secondary)]">
                    {category._count.posts}
                  </TableCell>
                  <TableCell className="text-[var(--admin-text-secondary)]">
                    {category._count.caseStudies}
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
