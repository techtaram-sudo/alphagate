import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";
import { Plus, UserCircle } from "lucide-react";

import { AdminShell } from "@/components/admin/layout/AdminShell";
import { EmptyState } from "@/components/admin/ui/EmptyState";
import { AdminTableActions } from "@/components/admin/ui/AdminTableActions";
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

export const metadata = { title: "Authors" };

export default async function AuthorsPage() {
  const session = await auth();
  if (!session?.user) redirect("/admin/login");

  const authors = await prisma.author.findMany({
    where: { deletedAt: null },
    orderBy: { updatedAt: "desc" },
    include: {
      _count: {
        select: {
          posts: true,
        },
      },
    },
  });

  return (
    <AdminShell
      title="Authors"
      breadcrumbs={[{ label: "Authors" }]}
      user={session.user}
    >
      <div className="mb-6 flex items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-[var(--admin-text)]">
            Authors
          </h1>
          <p className="mt-1 text-sm text-[var(--admin-text-secondary)]">
            Editorial contributors and bylines.
          </p>
        </div>
        <Button asChild className="bg-[var(--admin-primary)] text-white hover:bg-[var(--admin-primary-hover)]">
          <Link href="/admin/authors/new">
            <Plus className="mr-2 h-4 w-4" />
            New Author
          </Link>
        </Button>
      </div>

      {authors.length === 0 ? (
        <EmptyState
          icon={UserCircle}
          title="No authors yet"
          description="Add contributor profiles so posts and insights have clear ownership."
          action={{ label: "Create Author", href: "/admin/authors/new" }}
        />
      ) : (
        <div className="admin-panel overflow-hidden rounded-[28px]">
          <Table>
            <TableHeader>
              <TableRow className="border-[var(--admin-border-subtle)] hover:bg-transparent">
                <TableHead>Author</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Role</TableHead>
                <TableHead>Post Count</TableHead>
                <TableHead className="w-24 text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {authors.map((author) => (
                <TableRow
                  key={author.id}
                  className="border-[var(--admin-border-subtle)] hover:bg-white/5"
                >
                  <TableCell>
                    <Link
                      href={`/admin/authors/${author.id}`}
                      className="flex items-center gap-3 hover:text-white"
                    >
                      <div className="h-10 w-10 overflow-hidden rounded-2xl border border-white/10 bg-white/5">
                        {author.avatar ? (
                          <Image
                            src={author.avatar}
                            alt={author.name}
                            width={80}
                            height={80}
                            sizes="40px"
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          <div className="flex h-full w-full items-center justify-center text-sm font-semibold text-[var(--admin-text-secondary)]">
                            {author.name.charAt(0)}
                          </div>
                        )}
                      </div>
                      <div>
                        <p className="font-medium text-[var(--admin-text)]">
                          {author.name}
                        </p>
                        <p className="text-xs text-[var(--admin-text-secondary)]">
                          {author.slug}
                        </p>
                      </div>
                    </Link>
                  </TableCell>
                  <TableCell className="text-[var(--admin-text-secondary)]">
                    {author.email || "—"}
                  </TableCell>
                  <TableCell className="text-[var(--admin-text-secondary)]">
                    {author.role || "—"}
                  </TableCell>
                  <TableCell className="text-[var(--admin-text-secondary)]">
                    {author._count.posts}
                  </TableCell>
                  <TableCell>
                    <AdminTableActions
                      editHref={`/admin/authors/${author.id}`}
                      previewHref={buildAdminPreviewHref("authors", author.id)}
                      editLabel={`Edit ${author.name}`}
                      previewLabel={`Preview ${author.name}`}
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
