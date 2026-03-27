"use client";

import { X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface TagInputProps {
  value: string[];
  onChange: (next: string[]) => void;
  placeholder?: string;
}

function splitTags(value: string) {
  return value
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}

export function TagInput({
  value,
  onChange,
  placeholder = "tag-one, tag-two",
}: TagInputProps) {
  return (
    <div className="space-y-3">
      <Input
        value={value.join(", ")}
        onChange={(event) => onChange(splitTags(event.target.value))}
        className="border-[var(--admin-border)] bg-[var(--admin-bg)] text-[var(--admin-text)]"
        placeholder={placeholder}
      />
      {value.length > 0 ? (
        <div className="flex flex-wrap gap-2">
          {value.map((item) => (
            <span
              key={item}
              className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-xs text-[var(--admin-text-secondary)]"
            >
              {item}
              <Button
                type="button"
                variant="ghost"
                size="icon-xs"
                className="h-4 w-4 rounded-full text-[var(--admin-text-muted)] hover:bg-white/5 hover:text-white"
                onClick={() =>
                  onChange(value.filter((existing) => existing !== item))
                }
              >
                <X className="h-3 w-3" />
              </Button>
            </span>
          ))}
        </div>
      ) : null}
    </div>
  );
}
