import Link from "next/link";
import { redirect } from "next/navigation";
import { FileText, Plus } from "lucide-react";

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

export const metadata = { title: "Posts" };

export default async function PostsPage() {
  const session = await auth();
  if (!session?.user) redirect("/admin/login");

  const posts = await prisma.post.findMany({
    where: { deletedAt: null },
    orderBy: { updatedAt: "desc" },
    include: {
      author: { select: { name: true } },
      category: { select: { name: true } },
    },
  });

  return (
    <AdminShell title="Posts" breadcrumbs={[{ label: "Posts" }]} user={session.user}>
      <div className="mb-6 flex items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-[var(--admin-text)]">
            Posts
          </h1>
          <p className="mt-1 text-sm text-[var(--admin-text-secondary)]">
            {posts.length} total •{" "}
            {posts.filter((post) => post.status === "PUBLISHED").length} published
          </p>
        </div>
        <Button asChild className="bg-[var(--admin-primary)] text-white hover:bg-[var(--admin-primary-hover)]">
          <Link href="/admin/posts/new">
            <Plus className="mr-2 h-4 w-4" />
            New Post
          </Link>
        </Button>
      </div>

      {posts.length === 0 ? (
        <EmptyState
          icon={FileText}
          title="No posts yet"
          description="Create your first blog article to start building AlphaGate's editorial voice."
          action={{ label: "Create First Post", href: "/admin/posts/new" }}
        />
      ) : (
        <div className="admin-panel overflow-hidden rounded-[28px]">
          <Table>
            <TableHeader>
              <TableRow className="border-[var(--admin-border-subtle)] hover:bg-transparent">
                <TableHead>Title</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Author</TableHead>
                <TableHead>Modified</TableHead>
                <TableHead className="w-24 text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {posts.map((post) => (
                <TableRow
                  key={post.id}
                  className="border-[var(--admin-border-subtle)] hover:bg-white/5"
                >
                  <TableCell className="font-medium text-[var(--admin-text)]">
                    <Link href={`/admin/posts/${post.id}`} className="hover:text-white">
                      {post.title}
                    </Link>
                  </TableCell>
                  <TableCell>
                    <StatusBadge status={post.status} />
                  </TableCell>
                  <TableCell className="text-[var(--admin-text-secondary)]">
                    {post.category?.name || "—"}
                  </TableCell>
                  <TableCell className="text-[var(--admin-text-secondary)]">
                    {post.author.name}
                  </TableCell>
                  <TableCell className="text-[var(--admin-text-muted)]">
                    {formatDate(post.updatedAt)}
                  </TableCell>
                  <TableCell>
                    <AdminTableActions
                      editHref={`/admin/posts/${post.id}`}
                      previewHref={buildAdminPreviewHref("posts", post.id)}
                      editLabel={`Edit ${post.title}`}
                      previewLabel={`Preview ${post.title}`}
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
