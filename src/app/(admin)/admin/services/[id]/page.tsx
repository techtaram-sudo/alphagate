import { notFound, redirect } from "next/navigation";

import { ServiceEditor } from "@/components/admin/forms/ServiceEditor";
import { AdminShell } from "@/components/admin/layout/AdminShell";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";

type PageProps = {
  params: Promise<{ id: string }>;
};

export default async function EditServicePage({ params }: PageProps) {
  const session = await auth();
  if (!session?.user) redirect("/admin/login");

  const { id } = await params;
  const service = await prisma.service.findFirst({
    where: { id, deletedAt: null },
    include: {
      subServices: true,
      faqs: true,
    },
  });

  if (!service) notFound();

  const visibilityRecords = await prisma.sectionVisibility.findMany({
    where: { pageType: "SERVICE", pageSlug: service.slug },
  });
  const visibility = {
    ...Object.fromEntries(
      [
        "hero",
        "whatIs",
        "painPoints",
        "offerings",
        "process",
        "whyUs",
        "testimonials",
        "trust",
        "caseStudies",
        "experts",
        "techStack",
        "pricing",
        "faq",
        "cta",
        "related",
        "blogPosts",
      ].map((k) => [k, true]),
    ),
    ...Object.fromEntries(visibilityRecords.map((r) => [r.section, r.isVisible])),
  };

  return (
    <AdminShell
      title={service.title}
      breadcrumbs={[
        { label: "Services", href: "/admin/services" },
        { label: service.title },
      ]}
      user={session.user}
    >
      <ServiceEditor service={service} visibility={visibility} />
    </AdminShell>
  );
}
