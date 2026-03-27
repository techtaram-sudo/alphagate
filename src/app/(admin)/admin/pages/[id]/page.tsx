import { notFound, redirect } from "next/navigation";

import { PageEditor } from "@/components/admin/forms/PageEditor";
import { AdminShell } from "@/components/admin/layout/AdminShell";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";

type PageProps = {
  params: Promise<{ id: string }>;
};

export default async function EditPagePage({ params }: PageProps) {
  const session = await auth();
  if (!session?.user) redirect("/admin/login");

  const { id } = await params;
  const page = await prisma.page.findFirst({
    where: { id, deletedAt: null },
  });

  if (!page) notFound();

  return (
    <AdminShell
      title={page.title}
      breadcrumbs={[
        { label: "Pages", href: "/admin/pages" },
        { label: page.title },
      ]}
      user={session.user}
    >
      <PageEditor page={page} />
    </AdminShell>
  );
}
