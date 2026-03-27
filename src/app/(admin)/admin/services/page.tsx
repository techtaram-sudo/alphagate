import Link from "next/link";
import { redirect } from "next/navigation";
import { Briefcase, Plus } from "lucide-react";

import { AdminShell } from "@/components/admin/layout/AdminShell";
import { EmptyState } from "@/components/admin/ui/EmptyState";
import { AdminTableActions } from "@/components/admin/ui/AdminTableActions";
import { StatusBadge } from "@/components/admin/ui/StatusBadge";
import { Button } from "@/components/ui/button";
import { IconByName } from "@/components/shared/IconMap";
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

export const metadata = { title: "Services" };

export default async function ServicesPage() {
  const session = await auth();
  if (!session?.user) redirect("/admin/login");

  const services = await prisma.service.findMany({
    where: { deletedAt: null },
    orderBy: [{ displayOrder: "asc" }, { updatedAt: "desc" }],
  });

  return (
    <AdminShell
      title="Services"
      breadcrumbs={[{ label: "Services" }]}
      user={session.user}
    >
      <div className="mb-6 flex items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-[var(--admin-text)]">
            Services
          </h1>
          <p className="mt-1 text-sm text-[var(--admin-text-secondary)]">
            Core offerings shown across the public website.
          </p>
        </div>
        <Button asChild className="bg-[var(--admin-primary)] text-white hover:bg-[var(--admin-primary-hover)]">
          <Link href="/admin/services/new">
            <Plus className="mr-2 h-4 w-4" />
            New Service
          </Link>
        </Button>
      </div>

      {services.length === 0 ? (
        <EmptyState
          icon={Briefcase}
          title="No services defined"
          description="Add AlphaGate's service catalog so your public site and case studies have a strong content backbone."
          action={{ label: "Create Service", href: "/admin/services/new" }}
        />
      ) : (
        <div className="admin-panel overflow-hidden rounded-[28px]">
          <Table>
            <TableHeader>
              <TableRow className="border-[var(--admin-border-subtle)] hover:bg-transparent">
                <TableHead>Title</TableHead>
                <TableHead>Icon</TableHead>
                <TableHead>Order</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="w-24 text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {services.map((service) => (
                <TableRow
                  key={service.id}
                  className="border-[var(--admin-border-subtle)] hover:bg-white/5"
                >
                  <TableCell className="font-medium text-[var(--admin-text)]">
                    <Link
                      href={`/admin/services/${service.id}`}
                      className="hover:text-white"
                    >
                      {service.title}
                    </Link>
                  </TableCell>
                  <TableCell className="text-[var(--admin-text-secondary)]">
                    <span className="inline-flex items-center gap-2">
                      {service.icon ? (
                        <IconByName
                          name={service.icon}
                          className="h-4 w-4 text-[var(--admin-text-secondary)]"
                        />
                      ) : null}
                      {service.icon || "—"}
                    </span>
                  </TableCell>
                  <TableCell className="text-[var(--admin-text-secondary)]">
                    {service.displayOrder}
                  </TableCell>
                  <TableCell>
                    <StatusBadge status={service.status} />
                  </TableCell>
                  <TableCell>
                    <AdminTableActions
                      editHref={`/admin/services/${service.id}`}
                      previewHref={buildAdminPreviewHref("services", service.id)}
                      editLabel={`Edit ${service.title}`}
                      previewLabel={`Preview ${service.title}`}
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
