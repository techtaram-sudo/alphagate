import { redirect } from "next/navigation";

import { TeamMemberEditor } from "@/components/admin/forms/TeamMemberEditor";
import { AdminShell } from "@/components/admin/layout/AdminShell";
import { auth } from "@/lib/auth";

export const metadata = { title: "New Team Member" };

export default async function NewTeamMemberPage() {
  const session = await auth();
  if (!session?.user) redirect("/admin/login");

  return (
    <AdminShell
      title="New Team Member"
      breadcrumbs={[
        { label: "Team Members", href: "/admin/team" },
        { label: "New Team Member" },
      ]}
      user={session.user}
    >
      <TeamMemberEditor member={null} />
    </AdminShell>
  );
}
