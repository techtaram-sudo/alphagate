import { notFound, redirect } from "next/navigation";

import { TeamMemberEditor } from "@/components/admin/forms/TeamMemberEditor";
import { AdminShell } from "@/components/admin/layout/AdminShell";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";

type PageProps = {
  params: Promise<{ id: string }>;
};

export default async function EditTeamMemberPage({ params }: PageProps) {
  const session = await auth();
  if (!session?.user) redirect("/admin/login");

  const { id } = await params;
  const member = await prisma.teamMember.findFirst({
    where: { id, deletedAt: null },
  });

  if (!member) notFound();

  return (
    <AdminShell
      title={member.name}
      breadcrumbs={[
        { label: "Team Members", href: "/admin/team" },
        { label: member.name },
      ]}
      user={session.user}
    >
      <TeamMemberEditor member={member} />
    </AdminShell>
  );
}
