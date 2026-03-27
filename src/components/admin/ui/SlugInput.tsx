"use client";

import { useEffect, useState } from "react";
import { Lock, Unlock } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

function toSlug(value: string) {
  return value
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

interface SlugInputProps {
  value: string;
  title: string;
  onChange: (value: string) => void;
  prefix?: string;
}

export function SlugInput({
  value,
  title,
  onChange,
  prefix = "alphagate.in/",
}: SlugInputProps) {
  const [locked, setLocked] = useState(Boolean(value));

  useEffect(() => {
    if (!locked) {
      const nextSlug = toSlug(title);
      if (nextSlug !== value) {
        onChange(nextSlug);
      }
    }
  }, [locked, onChange, title, value]);

  return (
    <div className="space-y-2">
      <div className="flex items-center gap-2">
        <span className="shrink-0 text-xs text-[var(--admin-text-muted)]">
          {prefix}
        </span>
        <div className="relative flex-1">
          <Input
            value={value}
            onChange={(event) => onChange(toSlug(event.target.value))}
            className="border-[var(--admin-border)] bg-[var(--admin-bg)] pr-10 text-[var(--admin-text)]"
            placeholder="auto-generated-slug"
          />
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            className="absolute right-1 top-1/2 -translate-y-1/2 text-[var(--admin-text-muted)] hover:bg-white/5 hover:text-white"
            onClick={() => setLocked((current) => !current)}
            title={locked ? "Unlock slug auto-generation" : "Lock slug"}
          >
            {locked ? <Lock className="h-3.5 w-3.5" /> : <Unlock className="h-3.5 w-3.5" />}
          </Button>
        </div>
      </div>
      <p className="text-[11px] text-[var(--admin-text-muted)]">
        {locked
          ? "Slug is locked. Edit it directly if you need a custom URL."
          : "Slug updates automatically from the title until you lock it."}
      </p>
    </div>
  );
}
