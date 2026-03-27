import { redirect } from "next/navigation";

import { CaseStudyEditor } from "@/components/admin/forms/CaseStudyEditor";
import { AdminShell } from "@/components/admin/layout/AdminShell";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";

export const metadata = { title: "New Case Study" };

export default async function NewCaseStudyPage() {
  const session = await auth();
  if (!session?.user) redirect("/admin/login");

  const [categories, services] = await Promise.all([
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

  return (
    <AdminShell
      title="New Case Study"
      breadcrumbs={[
        { label: "Case Studies", href: "/admin/case-studies" },
        { label: "New Case Study" },
      ]}
      user={session.user}
    >
      <CaseStudyEditor
        caseStudy={null}
        categories={categories}
        services={services.map((service) => ({ id: service.id, name: service.title }))}
      />
    </AdminShell>
  );
}
