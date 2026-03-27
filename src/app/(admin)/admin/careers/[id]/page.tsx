import { notFound, redirect } from "next/navigation";

import { CareerEditor } from "@/components/admin/forms/CareerEditor";
import { AdminShell } from "@/components/admin/layout/AdminShell";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";

type PageProps = {
  params: Promise<{ id: string }>;
};

export default async function EditCareerPage({ params }: PageProps) {
  const session = await auth();
  if (!session?.user) redirect("/admin/login");

  const { id } = await params;
  const career = await prisma.career.findFirst({
    where: { id, deletedAt: null },
  });

  if (!career) notFound();

  return (
    <AdminShell
      title={career.title}
      breadcrumbs={[
        { label: "Careers", href: "/admin/careers" },
        { label: career.title },
      ]}
      user={session.user}
    >
      <CareerEditor career={career} />
    </AdminShell>
  );
}
