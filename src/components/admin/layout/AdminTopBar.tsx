"use client";

import { Menu, Search } from "lucide-react";

import { Button } from "@/components/ui/button";
import { AdminBreadcrumb } from "@/components/admin/layout/AdminBreadcrumb";

type BreadcrumbItem = {
  label: string;
  href?: string;
};

interface AdminTopBarProps {
  title: string;
  breadcrumbs?: BreadcrumbItem[];
  onMenuClick: () => void;
}

export function AdminTopBar({
  title,
  breadcrumbs,
  onMenuClick,
}: AdminTopBarProps) {
  return (
    <header className="sticky top-0 z-40 flex h-16 items-center border-b border-[var(--admin-border-subtle)] bg-[color:rgb(15_23_42_/_0.88)] px-4 backdrop-blur-xl lg:px-6">
      <Button
        variant="ghost"
        size="icon"
        className="mr-3 text-[var(--admin-text-secondary)] hover:bg-white/5 hover:text-white lg:hidden"
        onClick={onMenuClick}
      >
        <Menu className="h-5 w-5" />
      </Button>

      <div className="min-w-0 flex-1">
        {breadcrumbs && breadcrumbs.length > 0 ? (
          <AdminBreadcrumb items={breadcrumbs} />
        ) : (
          <h1 className="font-display text-sm font-semibold text-[var(--admin-text)]">
            {title}
          </h1>
        )}
      </div>

      <Button
        variant="ghost"
        size="sm"
        className="hidden gap-2 border border-[var(--admin-border-subtle)] bg-white/5 text-[var(--admin-text-secondary)] hover:bg-white/8 hover:text-white sm:flex"
      >
        <Search className="h-4 w-4" />
        <span className="text-xs">Search</span>
        <kbd className="rounded border border-white/10 bg-black/20 px-1.5 py-0.5 text-[10px] text-[var(--admin-text-muted)]">
          Ctrl K
        </kbd>
      </Button>
    </header>
  );
}
