"use client";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

interface SeoPanelProps {
  metaTitle: string;
  metaDescription: string;
  ogTitle: string;
  slug: string;
  onChange: (field: "metaTitle" | "metaDescription" | "ogTitle", value: string) => void;
}

export function SeoPanel({
  metaTitle,
  metaDescription,
  ogTitle,
  slug,
  onChange,
}: SeoPanelProps) {
  const baseUrl = "https://alphagate.in";

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-[var(--admin-border-subtle)] bg-[var(--admin-bg)] p-4">
        <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.22em] text-[var(--admin-text-muted)]">
          Google Preview
        </p>
        <p className="line-clamp-1 text-sm text-[#8ab4f8]">
          {metaTitle || "Page title preview"}
        </p>
        <p className="mt-0.5 text-xs text-[#4fa74f]">
          {baseUrl}
          {slug ? `/${slug.replace(/^\/+/, "")}` : ""}
        </p>
        <p className="mt-1 line-clamp-2 text-xs text-[#bdc1c6]">
          {metaDescription || "Page description will appear here."}
        </p>
      </div>

      <div className="space-y-2">
        <Label className="text-xs text-[var(--admin-text-secondary)]">
          Meta Title
          <span className="ml-1 text-[var(--admin-text-muted)]">
            ({metaTitle.length}/60)
          </span>
        </Label>
        <Input
          value={metaTitle}
          maxLength={60}
          onChange={(event) => onChange("metaTitle", event.target.value)}
          className="border-[var(--admin-border)] bg-[var(--admin-bg)] text-[var(--admin-text)]"
          placeholder="Override the search result title"
        />
      </div>

      <div className="space-y-2">
        <Label className="text-xs text-[var(--admin-text-secondary)]">
          Meta Description
          <span className="ml-1 text-[var(--admin-text-muted)]">
            ({metaDescription.length}/160)
          </span>
        </Label>
        <Textarea
          value={metaDescription}
          maxLength={160}
          rows={4}
          onChange={(event) =>
            onChange("metaDescription", event.target.value)
          }
          className="resize-none border-[var(--admin-border)] bg-[var(--admin-bg)] text-[var(--admin-text)]"
          placeholder="Describe what appears on this page"
        />
      </div>

      <div className="space-y-2">
        <Label className="text-xs text-[var(--admin-text-secondary)]">
          OG Title
          <span className="ml-1 text-[var(--admin-text-muted)]">
            ({ogTitle.length}/90)
          </span>
        </Label>
        <Input
          value={ogTitle}
          maxLength={90}
          onChange={(event) => onChange("ogTitle", event.target.value)}
          className="border-[var(--admin-border)] bg-[var(--admin-bg)] text-[var(--admin-text)]"
          placeholder="Social and Discover title"
        />
      </div>
    </div>
  );
}
