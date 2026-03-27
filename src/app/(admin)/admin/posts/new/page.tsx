import { redirect } from "next/navigation";

import { PostEditor } from "@/components/admin/forms/PostEditor";
import { AdminShell } from "@/components/admin/layout/AdminShell";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";

export const metadata = { title: "New Post" };

export default async function NewPostPage() {
  const session = await auth();
  if (!session?.user) redirect("/admin/login");

  const [authors, categories] = await Promise.all([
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

  return (
    <AdminShell
      title="New Post"
      breadcrumbs={[
        { label: "Posts", href: "/admin/posts" },
        { label: "New Post" },
      ]}
      user={session.user}
    >
      <PostEditor post={null} authors={authors} categories={categories} />
    </AdminShell>
  );
}
