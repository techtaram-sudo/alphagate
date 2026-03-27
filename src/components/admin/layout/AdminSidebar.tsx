"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";
import {
  ArrowLeftRight,
  Award,
  BookOpen,
  Briefcase,
  ExternalLink,
  FileText,
  FolderTree,
  Image,
  LayoutDashboard,
  LogOut,
  MessageSquare,
  Plus,
  Settings,
  Tag,
  User,
  UserCircle,
  Users,
  type LucideIcon,
} from "lucide-react";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Sheet, SheetContent } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

type AdminUser = {
  name?: string | null;
  email?: string | null;
};

type NavItem = {
  label: string;
  href: string;
  icon: LucideIcon;
};

type NavGroup = {
  label: string;
  items: NavItem[];
};

const navGroups: NavGroup[] = [
  {
    label: "Overview",
    items: [{ label: "Dashboard", href: "/admin", icon: LayoutDashboard }],
  },
  {
    label: "Content",
    items: [
      { label: "Posts", href: "/admin/posts", icon: FileText },
      { label: "Pages", href: "/admin/pages", icon: BookOpen },
      { label: "Services", href: "/admin/services", icon: Briefcase },
      { label: "Case Studies", href: "/admin/case-studies", icon: FolderTree },
    ],
  },
  {
    label: "People",
    items: [
      { label: "Authors", href: "/admin/authors", icon: UserCircle },
      { label: "Categories", href: "/admin/categories", icon: Tag },
      { label: "Team Members", href: "/admin/team", icon: Users },
      { label: "Careers", href: "/admin/careers", icon: Award },
    ],
  },
  {
    label: "Media & Config",
    items: [
      { label: "Media Library", href: "/admin/media", icon: Image },
      { label: "Testimonials", href: "/admin/testimonials", icon: MessageSquare },
      { label: "Redirects", href: "/admin/redirects", icon: ArrowLeftRight },
      { label: "Users", href: "/admin/users", icon: User },
      { label: "Settings", href: "/admin/settings", icon: Settings },
    ],
  },
];

const quickCreate = [
  { label: "New Post", href: "/admin/posts/new" },
  { label: "New Page", href: "/admin/pages/new" },
  { label: "New Service", href: "/admin/services/new" },
  { label: "New Case Study", href: "/admin/case-studies/new" },
];

function initials(name?: string | null, email?: string | null) {
  if (name?.trim()) {
    return name
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase() ?? "")
      .join("");
  }

  return (email?.[0] ?? "A").toUpperCase();
}

function SidebarContent({
  currentUser,
  onNavigate,
}: {
  currentUser?: AdminUser;
  onNavigate?: () => void;
}) {
  const pathname = usePathname();

  return (
    <div className="flex h-full flex-col bg-[var(--admin-sidebar-bg)] text-[var(--admin-sidebar-text)]">
      <div className="border-b border-[var(--admin-sidebar-border)] px-6 py-5">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,#22d3ee_0%,#1a44f5_100%)] font-display text-sm font-bold text-white shadow-lg shadow-black/20">
            AG
          </div>
          <div>
            <p className="font-display text-sm font-semibold text-white">
              AlphaGate Control
            </p>
            <p className="mt-0.5 text-[11px] text-[var(--admin-sidebar-muted)]">
              Operations dashboard
            </p>
          </div>
        </div>
      </div>

      <div className="border-b border-[var(--admin-sidebar-border)] px-4 py-4">
        <p className="mb-2 px-2 text-[10px] font-semibold uppercase tracking-[0.24em] text-[var(--admin-sidebar-muted)]">
          Quick Create
        </p>
        <div className="space-y-1">
          {quickCreate.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={onNavigate}
              className="flex items-center gap-2 rounded-xl px-3 py-2 text-xs text-[var(--admin-sidebar-text)] transition-colors hover:bg-[var(--admin-sidebar-hover)] hover:text-white"
            >
              <Plus className="h-3.5 w-3.5" />
              {item.label}
            </Link>
          ))}
        </div>
      </div>

      <nav className="admin-scrollbar flex-1 overflow-y-auto px-4 py-4">
        {navGroups.map((group) => (
          <div key={group.label} className="mb-5">
            <p className="mb-2 px-2 text-[10px] font-semibold uppercase tracking-[0.24em] text-[var(--admin-sidebar-muted)]">
              {group.label}
            </p>
            <div className="space-y-1">
              {group.items.map((item) => {
                const isActive =
                  item.href === "/admin"
                    ? pathname === "/admin"
                    : pathname === item.href || pathname.startsWith(`${item.href}/`);

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={onNavigate}
                    className={cn(
                      "flex items-center gap-3 rounded-2xl px-3 py-2.5 text-sm transition-all",
                      isActive
                        ? "bg-[var(--admin-sidebar-active)] font-medium text-white shadow-lg shadow-black/15"
                        : "text-[var(--admin-sidebar-text)] hover:bg-[var(--admin-sidebar-hover)] hover:text-white",
                    )}
                  >
                    <item.icon className="h-4 w-4 shrink-0" />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      <div className="border-t border-[var(--admin-sidebar-border)] px-4 py-4">
        <div className="rounded-2xl bg-white/5 p-3">
          <div className="flex items-center gap-3">
            <Avatar className="h-10 w-10 border border-white/10">
              <AvatarFallback className="bg-white/10 text-xs font-semibold text-white">
                {initials(currentUser?.name, currentUser?.email)}
              </AvatarFallback>
            </Avatar>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-white">
                {currentUser?.name || "AlphaGate Admin"}
              </p>
              <p className="truncate text-xs text-[var(--admin-sidebar-muted)]">
                {currentUser?.email || "admin@alphagate.in"}
              </p>
            </div>
          </div>

          <div className="mt-3 space-y-1">
            <Link
              href="/"
              target="_blank"
              onClick={onNavigate}
              className="flex items-center gap-2 rounded-xl px-2 py-1.5 text-xs text-[var(--admin-sidebar-text)] transition-colors hover:bg-[var(--admin-sidebar-hover)] hover:text-white"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              View website
            </Link>
            <button
              type="button"
              onClick={() => signOut({ callbackUrl: "/admin/login" })}
              className="flex w-full items-center gap-2 rounded-xl px-2 py-1.5 text-left text-xs text-[var(--admin-sidebar-text)] transition-colors hover:bg-red-500/10 hover:text-red-200"
            >
              <LogOut className="h-3.5 w-3.5" />
              Sign out
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

interface AdminSidebarProps {
  open: boolean;
  onClose: () => void;
  currentUser?: AdminUser;
}

export function AdminSidebar({
  open,
  onClose,
  currentUser,
}: AdminSidebarProps) {
  return (
    <>
      <aside className="fixed inset-y-0 left-0 z-50 hidden w-[280px] border-r border-[var(--admin-border-subtle)] lg:block">
        <SidebarContent currentUser={currentUser} />
      </aside>

      <Sheet open={open} onOpenChange={(nextOpen) => !nextOpen && onClose()}>
        <SheetContent
          side="left"
          className="w-[280px] border-[var(--admin-sidebar-border)] bg-[var(--admin-sidebar-bg)] p-0 text-[var(--admin-sidebar-text)]"
        >
          <SidebarContent currentUser={currentUser} onNavigate={onClose} />
        </SheetContent>
      </Sheet>
    </>
  );
}
