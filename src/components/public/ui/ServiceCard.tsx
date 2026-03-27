import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { IconByName } from "@/components/shared/IconMap";
import { cn } from "@/lib/utils";

export function ServiceCard({
  title,
  description,
  href,
  icon,
  className,
}: {
  title: string;
  description: string;
  href: string;
  icon?: string | null;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "group flex h-full flex-col justify-between gap-10 border-t border-[var(--color-neutral-200)] py-6 transition-transform duration-300 hover:-translate-y-1",
        className,
      )}
    >
      <div className="space-y-5">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--color-primary-50)] text-[var(--color-primary-600)] transition-colors duration-300 group-hover:bg-[var(--color-primary-600)] group-hover:text-white">
          <IconByName name={icon || "Blocks"} className="h-6 w-6" />
        </div>
        <div>
          <h3 className="font-display text-xl font-semibold text-[var(--color-neutral-950)]">
            {title}
          </h3>
          <p className="mt-3 text-sm leading-7 text-[var(--color-neutral-600)]">
            {description}
          </p>
        </div>
      </div>
      <span className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--color-primary-600)]">
        Learn More <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
      </span>
    </Link>
  );
}
