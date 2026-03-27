import { notFound, redirect } from "next/navigation";

import { AuthorEditor } from "@/components/admin/forms/AuthorEditor";
import { AdminShell } from "@/components/admin/layout/AdminShell";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";

type PageProps = {
  params: Promise<{ id: string }>;
};

export default async function EditAuthorPage({ params }: PageProps) {
  const session = await auth();
  if (!session?.user) redirect("/admin/login");

  const { id } = await params;
  const author = await prisma.author.findFirst({
    where: { id, deletedAt: null },
  });

  if (!author) notFound();

  return (
    <AdminShell
      title={author.name}
      breadcrumbs={[
        { label: "Authors", href: "/admin/authors" },
        { label: author.name },
      ]}
      user={session.user}
    >
      <AuthorEditor author={author} />
    </AdminShell>
  );
}
