"use client";

import Link from "next/link";
import { ChevronRight } from "lucide-react";

type BreadcrumbItem = {
  label: string;
  href?: string;
};

export function AdminBreadcrumb({ items }: { items: BreadcrumbItem[] }) {
  return (
    <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm">
      {items.map((item, index) => {
        const isLast = index === items.length - 1;

        return (
          <div key={`${item.label}-${index}`} className="flex items-center gap-2">
            {item.href && !isLast ? (
              <Link
                href={item.href}
                className="text-[var(--admin-text-secondary)] transition-colors hover:text-[var(--admin-text)]"
              >
                {item.label}
              </Link>
            ) : (
              <span
                className={
                  isLast
                    ? "font-medium text-[var(--admin-text)]"
                    : "text-[var(--admin-text-secondary)]"
                }
              >
                {item.label}
              </span>
            )}
            {!isLast ? (
              <ChevronRight className="h-4 w-4 text-[var(--admin-text-muted)]" />
            ) : null}
          </div>
        );
      })}
    </nav>
  );
}
