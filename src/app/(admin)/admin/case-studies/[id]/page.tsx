import { notFound, redirect } from "next/navigation";

import { CaseStudyEditor } from "@/components/admin/forms/CaseStudyEditor";
import { AdminShell } from "@/components/admin/layout/AdminShell";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";

type PageProps = {
  params: Promise<{ id: string }>;
};

export default async function EditCaseStudyPage({ params }: PageProps) {
  const session = await auth();
  if (!session?.user) redirect("/admin/login");

  const { id } = await params;

  const [caseStudy, categories, services] = await Promise.all([
    prisma.caseStudy.findFirst({
      where: { id, deletedAt: null },
      include: { category: true, service: true },
    }),
    prisma.category.findMany({
      select: { id: true, name: true },
      orderBy: { name: "asc" },
    }),
    prisma.service.findMany({
      where: { deletedAt: null },
      select: { id: true, title: true },
      orderBy: { title: "asc" },
    }),
  ]);

  if (!caseStudy) notFound();

  return (
    <AdminShell
      title={caseStudy.title}
      breadcrumbs={[
        { label: "Case Studies", href: "/admin/case-studies" },
        { label: caseStudy.title },
      ]}
      user={session.user}
    >
      <CaseStudyEditor
        caseStudy={caseStudy}
        categories={categories}
        services={services.map((service) => ({ id: service.id, name: service.title }))}
      />
    </AdminShell>
  );
}
