import { redirect } from "next/navigation";

import { PageEditor } from "@/components/admin/forms/PageEditor";
import { AdminShell } from "@/components/admin/layout/AdminShell";
import { auth } from "@/lib/auth";

export const metadata = { title: "New Page" };

export default async function NewPagePage() {
  const session = await auth();
  if (!session?.user) redirect("/admin/login");

  return (
    <AdminShell
      title="New Page"
      breadcrumbs={[
        { label: "Pages", href: "/admin/pages" },
        { label: "New Page" },
      ]}
      user={session.user}
    >
      <PageEditor page={null} />
    </AdminShell>
  );
}
