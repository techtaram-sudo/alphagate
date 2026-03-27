import { redirect } from "next/navigation";

import { ServiceEditor } from "@/components/admin/forms/ServiceEditor";
import { AdminShell } from "@/components/admin/layout/AdminShell";
import { auth } from "@/lib/auth";

export const metadata = { title: "New Service" };

export default async function NewServicePage() {
  const session = await auth();
  if (!session?.user) redirect("/admin/login");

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
  };

  return (
    <AdminShell
      title="New Service"
      breadcrumbs={[
        { label: "Services", href: "/admin/services" },
        { label: "New Service" },
      ]}
      user={session.user}
    >
      <ServiceEditor service={null} visibility={visibility} />
    </AdminShell>
  );
}
