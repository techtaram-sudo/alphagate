"use client";

import { useState } from "react";

import { AdminSidebar } from "@/components/admin/layout/AdminSidebar";
import { AdminTopBar } from "@/components/admin/layout/AdminTopBar";

type BreadcrumbItem = {
  label: string;
  href?: string;
};

type AdminUser = {
  name?: string | null;
  email?: string | null;
};

interface AdminShellProps {
  children: React.ReactNode;
  title: string;
  breadcrumbs?: BreadcrumbItem[];
  user?: AdminUser;
}

export function AdminShell({
  children,
  title,
  breadcrumbs,
  user,
}: AdminShellProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-[var(--admin-bg)] text-[var(--admin-text)]">
      <AdminSidebar
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        currentUser={user}
      />

      <div className="flex min-w-0 flex-1 flex-col lg:ml-[280px]">
        <AdminTopBar
          title={title}
          breadcrumbs={breadcrumbs}
          onMenuClick={() => setSidebarOpen(true)}
        />
        <main className="admin-grid admin-scrollbar flex-1 overflow-y-auto p-4 lg:p-8">
          <div className="mx-auto w-full max-w-7xl">{children}</div>
        </main>
      </div>
    </div>
  );
}
