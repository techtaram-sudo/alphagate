import { redirect } from "next/navigation";
import { User } from "lucide-react";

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
import { formatDate } from "@/lib/utils";

export const metadata = { title: "Users" };

export default async function UsersPage() {
  const session = await auth();
  if (!session?.user) redirect("/admin/login");

  const users = await prisma.user.findMany({
    orderBy: { updatedAt: "desc" },
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
      lastLoginAt: true,
      isActive: true,
    },
  });

  return (
    <AdminShell title="Users" breadcrumbs={[{ label: "Users" }]} user={session.user}>
      <div className="mb-6">
        <h1 className="font-display text-2xl font-bold text-[var(--admin-text)]">
          Users
        </h1>
        <p className="mt-1 text-sm text-[var(--admin-text-secondary)]">
          Admin accounts with platform access and publishing roles.
        </p>
      </div>

      {users.length === 0 ? (
        <EmptyState
          icon={User}
          title="No users found"
          description="Invite administrators from the settings page to populate the access list."
        />
      ) : (
        <div className="admin-panel overflow-hidden rounded-[28px]">
          <Table>
            <TableHeader>
              <TableRow className="border-[var(--admin-border-subtle)] hover:bg-transparent">
                <TableHead>Name</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Role</TableHead>
                <TableHead>Last Login</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {users.map((user) => (
                <TableRow
                  key={user.id}
                  className="border-[var(--admin-border-subtle)] hover:bg-white/5"
                >
                  <TableCell className="font-medium text-[var(--admin-text)]">
                    {user.name || "Unnamed user"}
                  </TableCell>
                  <TableCell className="text-[var(--admin-text-secondary)]">
                    {user.email}
                  </TableCell>
                  <TableCell className="text-[var(--admin-text-secondary)]">
                    {user.role}
                  </TableCell>
                  <TableCell className="text-[var(--admin-text-secondary)]">
                    {user.lastLoginAt ? formatDate(user.lastLoginAt) : "Never"}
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
