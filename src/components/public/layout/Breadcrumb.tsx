import Link from "next/link";
import { ChevronRight } from "lucide-react";

export function Breadcrumb({
  items,
  light = false,
}: {
  items: Array<{ label: string; href?: string }>;
  light?: boolean;
}) {
  return (
    <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-sm">
      {items.map((item, index) => (
        <div key={`${item.label}-${index}`} className="flex items-center gap-2">
          {index > 0 ? (
            <ChevronRight className={`h-4 w-4 ${light ? "text-white/40" : "text-[var(--color-neutral-400)]"}`} />
          ) : null}
          {item.href ? (
            <Link
              href={item.href}
              className={light ? "text-white/65 transition hover:text-white" : "text-[var(--color-neutral-500)] transition hover:text-[var(--color-primary-600)]"}
            >
              {item.label}
            </Link>
          ) : (
            <span className={light ? "text-white" : "text-[var(--color-neutral-950)]"}>
              {item.label}
            </span>
          )}
        </div>
      ))}
    </nav>
  );
}
