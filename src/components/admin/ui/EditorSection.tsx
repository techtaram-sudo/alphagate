import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

interface EditorSectionProps {
  title: string;
  description?: string;
  children: ReactNode;
  className?: string;
}

export function EditorSection({
  title,
  description,
  children,
  className,
}: EditorSectionProps) {
  return (
    <section className={cn("admin-panel rounded-[28px] p-5 lg:p-6", className)}>
      <div className="mb-5">
        <h2 className="font-display text-base font-semibold text-[var(--admin-text)]">
          {title}
        </h2>
        {description ? (
          <p className="mt-1 text-sm text-[var(--admin-text-secondary)]">
            {description}
          </p>
        ) : null}
      </div>
      {children}
    </section>
  );
}
