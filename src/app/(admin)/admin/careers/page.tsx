import Link from "next/link";
import { redirect } from "next/navigation";
import { Award, Pencil, Plus } from "lucide-react";

import { AdminShell } from "@/components/admin/layout/AdminShell";
import { EmptyState } from "@/components/admin/ui/EmptyState";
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
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";

export const metadata = { title: "Careers" };

export default async function CareersPage() {
  const session = await auth();
  if (!session?.user) redirect("/admin/login");

  const careers = await prisma.career.findMany({
    where: { deletedAt: null },
    orderBy: { updatedAt: "desc" },
  });

  return (
    <AdminShell title="Careers" breadcrumbs={[{ label: "Careers" }]} user={session.user}>
      <div className="mb-6 flex items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-[var(--admin-text)]">
            Careers
          </h1>
          <p className="mt-1 text-sm text-[var(--admin-text-secondary)]">
            Open positions, hiring notes, and recruiting content.
          </p>
        </div>
        <Button asChild className="bg-[var(--admin-primary)] text-white hover:bg-[var(--admin-primary-hover)]">
          <Link href="/admin/careers/new">
            <Plus className="mr-2 h-4 w-4" />
            New Career
          </Link>
        </Button>
      </div>

      {careers.length === 0 ? (
        <EmptyState
          icon={Award}
          title="No roles listed"
          description="Create openings so the careers page reflects active hiring needs."
          action={{ label: "Create Job Opening", href: "/admin/careers/new" }}
        />
      ) : (
        <div className="admin-panel overflow-hidden rounded-[28px]">
          <Table>
            <TableHeader>
              <TableRow className="border-[var(--admin-border-subtle)] hover:bg-transparent">
                <TableHead>Title</TableHead>
                <TableHead>Department</TableHead>
                <TableHead>Location</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="w-16" />
              </TableRow>
            </TableHeader>
            <TableBody>
              {careers.map((career) => (
                <TableRow
                  key={career.id}
                  className="border-[var(--admin-border-subtle)] hover:bg-white/5"
                >
                  <TableCell className="font-medium text-[var(--admin-text)]">
                    <Link
                      href={`/admin/careers/${career.id}`}
                      className="hover:text-white"
                    >
                      {career.title}
                    </Link>
                  </TableCell>
                  <TableCell className="text-[var(--admin-text-secondary)]">
                    {career.department}
                  </TableCell>
                  <TableCell className="text-[var(--admin-text-secondary)]">
                    {career.location}
                  </TableCell>
                  <TableCell>
                    <StatusBadge status={career.status} />
                  </TableCell>
                  <TableCell>
                    <Button variant="ghost" size="icon-sm" asChild className="text-[var(--admin-text-secondary)] hover:bg-white/5 hover:text-white">
                      <Link href={`/admin/careers/${career.id}`}>
                        <Pencil className="h-4 w-4" />
                      </Link>
                    </Button>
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
