import { redirect } from "next/navigation";

import { SettingsEditor } from "@/components/admin/forms/SettingsEditor";
import { AdminShell } from "@/components/admin/layout/AdminShell";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";

export const metadata = { title: "Settings" };

export default async function SettingsPage() {
  const session = await auth();
  if (!session?.user) redirect("/admin/login");

  const [settings, users, homeVisibility] = await Promise.all([
    prisma.setting.findMany({
      orderBy: [{ group: "asc" }, { key: "asc" }],
    }),
    prisma.user.findMany({
      orderBy: { updatedAt: "desc" },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        lastLoginAt: true,
        isActive: true,
      },
    }),
    prisma.sectionVisibility.findMany({
      where: { pageType: "HOME", pageSlug: "" },
    }),
  ]);

  const homeVisMap = {
    ...Object.fromEntries(
      [
        "hero",
        "trustBar",
        "services",
        "whyAlphaGate",
        "caseStudies",
        "stats",
        "testimonials",
        "globalPresence",
        "blogPosts",
        "cta",
      ].map((k) => [k, true]),
    ),
    ...Object.fromEntries(homeVisibility.map((r) => [r.section, r.isVisible])),
  };

  return (
    <AdminShell
      title="Settings"
      breadcrumbs={[{ label: "Settings" }]}
      user={session.user}
    >
      <div className="mb-6">
        <h1 className="font-display text-2xl font-bold text-[var(--admin-text)]">
          Settings
        </h1>
        <p className="mt-1 text-sm text-[var(--admin-text-secondary)]">
          Configure shared site defaults, SEO settings, integrations, and user access.
        </p>
      </div>
      <SettingsEditor settings={settings} users={users} homeVisMap={homeVisMap} />
    </AdminShell>
  );
}
