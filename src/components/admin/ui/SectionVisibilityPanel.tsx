"use client";

import { useState } from "react";

import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { toast } from "@/components/ui/toast";
import { cn } from "@/lib/utils";

interface Section {
  key: string;
  label: string;
}

const SERVICE_SECTIONS: Section[] = [
  { key: "hero", label: "Hero" },
  { key: "whatIs", label: "What Is [Service]" },
  { key: "painPoints", label: "Pain Points" },
  { key: "offerings", label: "Our Services / Offerings" },
  { key: "process", label: "Our Process" },
  { key: "whyUs", label: "Why Choose AlphaGate" },
  { key: "testimonials", label: "Client Testimonials" },
  { key: "trust", label: "Certifications & Trust" },
  { key: "caseStudies", label: "Case Studies" },
  { key: "experts", label: "Our Experts" },
  { key: "techStack", label: "Tech Stack" },
  { key: "pricing", label: "Pricing & Engagement Models" },
  { key: "faq", label: "FAQ" },
  { key: "cta", label: "Final CTA" },
  { key: "related", label: "Related Services" },
  { key: "blogPosts", label: "Related Blog Posts" },
];

const HOME_SECTIONS: Section[] = [
  { key: "hero", label: "Hero" },
  { key: "trustBar", label: "Trust Bar (Logo Marquee)" },
  { key: "services", label: "Services Overview" },
  { key: "whyAlphaGate", label: "Why AlphaGate" },
  { key: "caseStudies", label: "Featured Case Studies" },
  { key: "stats", label: "Stats Counter" },
  { key: "testimonials", label: "Testimonials" },
  { key: "globalPresence", label: "Global Presence (Offices)" },
  { key: "blogPosts", label: "Latest Blog Posts" },
  { key: "cta", label: "Final CTA" },
];

interface SectionVisibilityPanelProps {
  pageType: "HOME" | "SERVICE";
  pageSlug?: string;
  initialVisibility: Record<string, boolean>;
}

export function SectionVisibilityPanel({
  pageType,
  pageSlug,
  initialVisibility,
}: SectionVisibilityPanelProps) {
  const sections = pageType === "HOME" ? HOME_SECTIONS : SERVICE_SECTIONS;
  const [visibility, setVisibility] = useState<Record<string, boolean>>(initialVisibility);
  const [saving, setSaving] = useState<string | null>(null);

  async function handleToggle(key: string, newValue: boolean) {
    const label = sections.find((s) => s.key === key)?.label ?? key;
    setSaving(key);
    setVisibility((prev) => ({ ...prev, [key]: newValue }));

    try {
      const res = await fetch("/api/admin/visibility", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          pageType,
          pageSlug: pageSlug ?? null,
          section: key,
          isVisible: newValue,
        }),
      });

      if (!res.ok) throw new Error();

      toast(newValue ? "Section shown" : "Section hidden", {
        description: `"${label}" is now ${newValue ? "visible" : "hidden"} on the live page.`,
      });
    } catch {
      setVisibility((prev) => ({ ...prev, [key]: !newValue }));
      toast("Failed to update", {
        description: "Could not save visibility change. Please try again.",
      });
    } finally {
      setSaving(null);
    }
  }

  return (
    <div className="overflow-hidden rounded-xl border border-[var(--admin-border-subtle)] bg-[var(--admin-bg-card)]">
      <div className="border-b border-[var(--admin-border-subtle)] px-6 py-4">
        <h3 className="text-sm font-semibold text-[var(--admin-text)]">
          Page Section Visibility
        </h3>
        <p className="mt-0.5 text-xs text-[var(--admin-text-muted)]">
          Changes are instant - no redeploy required.
        </p>
      </div>

      <div className="divide-y divide-[var(--admin-border-subtle)]">
        {sections.map((section) => {
          const isVisible = visibility[section.key] ?? true;
          const isSaving = saving === section.key;

          return (
            <div
              key={section.key}
              className={cn(
                "flex items-center justify-between px-6 py-3.5 transition-colors",
                !isVisible && "opacity-50",
              )}
            >
              <div className="flex items-center gap-3">
                <div
                  className={cn(
                    "h-1.5 w-1.5 shrink-0 rounded-full",
                    isVisible ? "bg-emerald-400" : "bg-[var(--admin-text-muted)]",
                  )}
                />
                <Label
                  htmlFor={`vis-${section.key}`}
                  className="cursor-pointer select-none text-sm text-[var(--admin-text)]"
                >
                  {section.label}
                </Label>
              </div>
              <Switch
                id={`vis-${section.key}`}
                checked={isVisible}
                disabled={isSaving}
                onCheckedChange={(val) => handleToggle(section.key, val)}
                className="shrink-0 data-[state=checked]:bg-primary-600"
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}
