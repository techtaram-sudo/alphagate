import Link from "next/link";
import { ExternalLink, Pencil } from "lucide-react";

import { Button } from "@/components/ui/button";

interface AdminTableActionsProps {
  editHref: string;
  previewHref?: string | null;
  editLabel?: string;
  previewLabel?: string;
}

export function AdminTableActions({
  editHref,
  previewHref,
  editLabel = "Edit item",
  previewLabel = "Preview item",
}: AdminTableActionsProps) {
  return (
    <div className="flex items-center justify-end gap-1">
      {previewHref ? (
        <Button
          variant="ghost"
          size="icon-sm"
          asChild
          className="text-[var(--admin-text-secondary)] hover:bg-white/5 hover:text-white"
        >
          <Link
            href={previewHref}
            target="_blank"
            rel="noreferrer"
            aria-label={previewLabel}
            title={previewLabel}
          >
            <ExternalLink className="h-4 w-4" />
          </Link>
        </Button>
      ) : null}
      <Button
        variant="ghost"
        size="icon-sm"
        asChild
        className="text-[var(--admin-text-secondary)] hover:bg-white/5 hover:text-white"
      >
        <Link href={editHref} aria-label={editLabel} title={editLabel}>
          <Pencil className="h-4 w-4" />
        </Link>
      </Button>
    </div>
  );
}
