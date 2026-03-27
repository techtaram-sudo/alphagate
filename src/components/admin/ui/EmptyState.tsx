import Link from "next/link";
import type { LucideIcon } from "lucide-react";

import { Button } from "@/components/ui/button";

interface EmptyStateProps {
  icon: LucideIcon;
  title: string;
  description: string;
  action?: {
    label: string;
    href: string;
  };
}

export function EmptyState({
  icon: Icon,
  title,
  description,
  action,
}: EmptyStateProps) {
  return (
    <div className="admin-panel flex flex-col items-center justify-center rounded-[28px] px-6 py-20 text-center">
      <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-3xl border border-white/10 bg-white/5">
        <Icon className="h-7 w-7 text-[var(--admin-text-muted)]" />
      </div>
      <h3 className="font-display text-lg font-semibold text-[var(--admin-text)]">
        {title}
      </h3>
      <p className="mt-2 max-w-md text-sm text-[var(--admin-text-secondary)]">
        {description}
      </p>
      {action ? (
        <Button
          asChild
          className="mt-6 bg-[var(--admin-primary)] text-white hover:bg-[var(--admin-primary-hover)]"
        >
          <Link href={action.href}>{action.label}</Link>
        </Button>
      ) : null}
    </div>
  );
}
