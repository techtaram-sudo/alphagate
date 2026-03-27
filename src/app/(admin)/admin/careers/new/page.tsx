import { redirect } from "next/navigation";

import { CareerEditor } from "@/components/admin/forms/CareerEditor";
import { AdminShell } from "@/components/admin/layout/AdminShell";
import { auth } from "@/lib/auth";

export const metadata = { title: "New Career" };

export default async function NewCareerPage() {
  const session = await auth();
  if (!session?.user) redirect("/admin/login");

  return (
    <AdminShell
      title="New Career"
      breadcrumbs={[
        { label: "Careers", href: "/admin/careers" },
        { label: "New Career" },
      ]}
      user={session.user}
    >
      <CareerEditor career={null} />
    </AdminShell>
  );
}
