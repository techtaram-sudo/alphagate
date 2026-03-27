import { redirect } from "next/navigation";

import { AuthorEditor } from "@/components/admin/forms/AuthorEditor";
import { AdminShell } from "@/components/admin/layout/AdminShell";
import { auth } from "@/lib/auth";

export const metadata = { title: "New Author" };

export default async function NewAuthorPage() {
  const session = await auth();
  if (!session?.user) redirect("/admin/login");

  return (
    <AdminShell
      title="New Author"
      breadcrumbs={[
        { label: "Authors", href: "/admin/authors" },
        { label: "New Author" },
      ]}
      user={session.user}
    >
      <AuthorEditor author={null} />
    </AdminShell>
  );
}
