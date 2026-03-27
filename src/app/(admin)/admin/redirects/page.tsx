import { redirect } from "next/navigation";

import { RedirectsManager } from "@/components/admin/forms/RedirectsManager";
import { AdminShell } from "@/components/admin/layout/AdminShell";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";

export const metadata = { title: "Redirects" };

export default async function RedirectsPage() {
  const session = await auth();
  if (!session?.user) redirect("/admin/login");

  const redirects = await prisma.redirect.findMany({
    orderBy: { updatedAt: "desc" },
  });

  return (
    <AdminShell
      title="Redirects"
      breadcrumbs={[{ label: "Redirects" }]}
      user={session.user}
    >
      <div className="mb-6">
        <h1 className="font-display text-2xl font-bold text-[var(--admin-text)]">
          Redirects
        </h1>
        <p className="mt-1 text-sm text-[var(--admin-text-secondary)]">
          Legacy path forwarding and migration cleanup rules.
        </p>
      </div>

      <RedirectsManager redirects={redirects} />
    </AdminShell>
  );
}
