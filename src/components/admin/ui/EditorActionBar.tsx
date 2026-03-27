"use client";

import Link from "next/link";
import { ExternalLink, Loader2, Save, Send } from "lucide-react";

import { Button } from "@/components/ui/button";

interface EditorActionBarProps {
  isSaving?: boolean;
  canPublish?: boolean;
  onSaveDraft: () => void;
  onPublish: () => void;
  draftLabel?: string;
  publishLabel?: string;
  previewHref?: string | null;
  previewLabel?: string;
}

export function EditorActionBar({
  isSaving = false,
  canPublish = true,
  onSaveDraft,
  onPublish,
  draftLabel = "Save Draft",
  publishLabel = "Publish",
  previewHref,
  previewLabel = "Preview",
}: EditorActionBarProps) {
  return (
    <div className="mb-8 flex flex-col gap-4 rounded-[24px] border border-[var(--admin-border-subtle)] bg-[color:rgb(15_23_42_/_0.92)] px-4 py-4 shadow-lg shadow-black/20 backdrop-blur-xl lg:flex-row lg:items-center lg:justify-between">
      <div>
        <p className="text-sm font-medium text-[var(--admin-text)]">
          Save and verify changes
        </p>
        <p className="text-xs text-[var(--admin-text-secondary)]">
          Keep work in draft, publish updates, or open a preview in a new tab.
        </p>
      </div>
      <div className="flex flex-wrap items-center gap-2 lg:justify-end">
        {previewHref ? (
          <Button
            type="button"
            variant="outline"
            asChild
            className="border-[var(--admin-border)] bg-white/5 text-[var(--admin-text)] hover:bg-white/8"
          >
            <Link href={previewHref} target="_blank" rel="noreferrer">
              <ExternalLink className="mr-2 h-4 w-4" />
              {previewLabel}
            </Link>
          </Button>
        ) : null}
        <Button
          type="button"
          variant="outline"
          onClick={onSaveDraft}
          disabled={isSaving}
          className="border-[var(--admin-border)] bg-white/5 text-[var(--admin-text)] hover:bg-white/8"
        >
          {isSaving ? (
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          ) : (
            <Save className="mr-2 h-4 w-4" />
          )}
          {draftLabel}
        </Button>
        <Button
          type="button"
          onClick={onPublish}
          disabled={isSaving || !canPublish}
          className="bg-[var(--admin-primary)] text-white hover:bg-[var(--admin-primary-hover)]"
        >
          {isSaving ? (
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          ) : (
            <Send className="mr-2 h-4 w-4" />
          )}
          {publishLabel}
        </Button>
      </div>
    </div>
  );
}
