import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";
import { Pencil, Plus, Users } from "lucide-react";

import { AdminShell } from "@/components/admin/layout/AdminShell";
import { EmptyState } from "@/components/admin/ui/EmptyState";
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

export const metadata = { title: "Team Members" };

export default async function TeamPage() {
  const session = await auth();
  if (!session?.user) redirect("/admin/login");

  const teamMembers = await prisma.teamMember.findMany({
    where: { deletedAt: null },
    orderBy: [{ displayOrder: "asc" }, { updatedAt: "desc" }],
  });

  return (
    <AdminShell
      title="Team Members"
      breadcrumbs={[{ label: "Team Members" }]}
      user={session.user}
    >
      <div className="mb-6 flex items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-[var(--admin-text)]">
            Team Members
          </h1>
          <p className="mt-1 text-sm text-[var(--admin-text-secondary)]">
            Leadership and delivery talent showcased on the public site.
          </p>
        </div>
        <Button asChild className="bg-[var(--admin-primary)] text-white hover:bg-[var(--admin-primary-hover)]">
          <Link href="/admin/team/new">
            <Plus className="mr-2 h-4 w-4" />
            New Team Member
          </Link>
        </Button>
      </div>

      {teamMembers.length === 0 ? (
        <EmptyState
          icon={Users}
          title="No team members added"
          description="Highlight the people behind AlphaGate's delivery, strategy, and leadership."
          action={{ label: "Add Team Member", href: "/admin/team/new" }}
        />
      ) : (
        <div className="admin-panel overflow-hidden rounded-[28px]">
          <Table>
            <TableHeader>
              <TableRow className="border-[var(--admin-border-subtle)] hover:bg-transparent">
                <TableHead>Name</TableHead>
                <TableHead>Role</TableHead>
                <TableHead>Leadership</TableHead>
                <TableHead>Order</TableHead>
                <TableHead className="w-16" />
              </TableRow>
            </TableHeader>
            <TableBody>
              {teamMembers.map((member) => (
                <TableRow
                  key={member.id}
                  className="border-[var(--admin-border-subtle)] hover:bg-white/5"
                >
                  <TableCell>
                    <Link
                      href={`/admin/team/${member.id}`}
                      className="flex items-center gap-3 hover:text-white"
                    >
                      <div className="h-10 w-10 overflow-hidden rounded-2xl border border-white/10 bg-white/5">
                        {member.photo ? (
                          <Image
                            src={member.photo}
                            alt={member.name}
                            width={80}
                            height={80}
                            sizes="40px"
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          <div className="flex h-full w-full items-center justify-center text-sm font-semibold text-[var(--admin-text-secondary)]">
                            {member.name.charAt(0)}
                          </div>
                        )}
                      </div>
                      <span className="font-medium text-[var(--admin-text)]">
                        {member.name}
                      </span>
                    </Link>
                  </TableCell>
                  <TableCell className="text-[var(--admin-text-secondary)]">
                    {member.role}
                  </TableCell>
                  <TableCell className="text-[var(--admin-text-secondary)]">
                    {member.isLeadership ? "Yes" : "No"}
                  </TableCell>
                  <TableCell className="text-[var(--admin-text-secondary)]">
                    {member.displayOrder}
                  </TableCell>
                  <TableCell>
                    <Button variant="ghost" size="icon-sm" asChild className="text-[var(--admin-text-secondary)] hover:bg-white/5 hover:text-white">
                      <Link href={`/admin/team/${member.id}`}>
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
