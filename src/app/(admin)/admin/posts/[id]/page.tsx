import { notFound, redirect } from "next/navigation";

import { PostEditor } from "@/components/admin/forms/PostEditor";
import { AdminShell } from "@/components/admin/layout/AdminShell";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";

type PageProps = {
  params: Promise<{ id: string }>;
};

export default async function EditPostPage({ params }: PageProps) {
  const session = await auth();
  if (!session?.user) redirect("/admin/login");

  const { id } = await params;

  const [post, authors, categories] = await Promise.all([
    prisma.post.findFirst({
      where: { id, deletedAt: null },
      include: { author: true, category: true },
    }),
    prisma.author.findMany({
      where: { deletedAt: null, isActive: true },
      select: { id: true, name: true },
      orderBy: { name: "asc" },
    }),
    prisma.category.findMany({
      select: { id: true, name: true },
      orderBy: { name: "asc" },
    }),
  ]);

  if (!post) notFound();

  return (
    <AdminShell
      title={post.title}
      breadcrumbs={[
        { label: "Posts", href: "/admin/posts" },
        { label: post.title },
      ]}
      user={session.user}
    >
      <PostEditor post={post} authors={authors} categories={categories} />
    </AdminShell>
  );
}
