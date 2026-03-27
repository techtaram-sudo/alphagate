"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import type { Prisma } from "@prisma/client";
import { Plus, Trash2 } from "lucide-react";

import { EditorActionBar } from "@/components/admin/ui/EditorActionBar";
import { EditorSection } from "@/components/admin/ui/EditorSection";
import { ImageUploadField } from "@/components/admin/ui/ImageUploadField";
import { RichTextEditor } from "@/components/admin/ui/RichTextEditor";
import { SeoPanel } from "@/components/admin/ui/SeoPanel";
import { SlugInput } from "@/components/admin/ui/SlugInput";
import { TagInput } from "@/components/admin/ui/TagInput";
import { saveCollectionItem } from "@/components/admin/forms/helpers";
import { toast } from "@/components/ui/toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { buildAdminPreviewHref } from "@/lib/admin-preview";

type CaseStudyWithRelations = Prisma.CaseStudyGetPayload<{
  include: {
    category: true;
    service: true;
  };
}>;

type Option = {
  id: string;
  name: string;
};

export function CaseStudyEditor({
  caseStudy,
  categories,
  services,
}: {
  caseStudy: CaseStudyWithRelations | null;
  categories: Option[];
  services: Option[];
}) {
  const router = useRouter();
  const isNew = !caseStudy;
  const [isSaving, setIsSaving] = useState(false);
  const [form, setForm] = useState({
    title: caseStudy?.title || "",
    slug: caseStudy?.slug || "",
    clientName: caseStudy?.clientName || "",
    industry: caseStudy?.industry || "",
    duration: caseStudy?.duration || "",
    year: caseStudy?.year?.toString() || "",
    services: caseStudy?.services || [],
    technologies: caseStudy?.technologies || [],
    description: caseStudy?.description || "",
    challenge: caseStudy?.challenge || "<p></p>",
    solution: caseStudy?.solution || "<p></p>",
    results: caseStudy?.results || "<p></p>",
    actions: caseStudy?.actions || [],
    metric: caseStudy?.metric || "",
    resultMetrics:
      caseStudy?.resultMetrics && Array.isArray(caseStudy.resultMetrics)
        ? caseStudy.resultMetrics.map((item) => ({
            label: String(
              typeof item === "object" && item && "label" in item
                ? item.label
                : "",
            ),
            value: String(
              typeof item === "object" && item && "value" in item
                ? item.value
                : "",
            ),
          }))
        : [],
    featuredImage: caseStudy?.featuredImage || "",
    galleryImages: caseStudy?.galleryImages || [],
    status: caseStudy?.status || "DRAFT",
    isFeatured: caseStudy?.isFeatured ?? false,
    metaTitle: caseStudy?.metaTitle || "",
    metaDescription: caseStudy?.metaDescription || "",
    ogTitle: caseStudy?.ogTitle || "",
    ogImage: caseStudy?.ogImage || "",
    customSchema: caseStudy?.customSchema || "",
    categoryId: caseStudy?.categoryId || "",
    serviceId: caseStudy?.serviceId || "",
  });

  const endpoint = useMemo(
    () =>
      isNew
        ? "/api/admin/case-studies"
        : `/api/admin/case-studies/${caseStudy.id}`,
    [caseStudy, isNew],
  );
  const previewHref = !isNew
    ? buildAdminPreviewHref("case-studies", caseStudy.id)
    : null;

  function updateField<K extends keyof typeof form>(field: K, value: (typeof form)[K]) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  async function save(status: "DRAFT" | "PUBLISHED") {
    if (!form.title.trim() || !form.slug.trim()) {
      toast("Title and slug are required.");
      return;
    }

    setIsSaving(true);

    try {
      const saved = await saveCollectionItem<{ id: string }>(
        endpoint,
        isNew ? "POST" : "PUT",
        {
          ...form,
          clientName: form.clientName || null,
          industry: form.industry || null,
          duration: form.duration || null,
          year: form.year ? Number(form.year) : null,
          description: form.description || null,
          challenge: form.challenge || null,
          solution: form.solution || null,
          results: form.results || null,
          metric: form.metric || null,
          featuredImage: form.featuredImage || null,
          metaTitle: form.metaTitle || null,
          metaDescription: form.metaDescription || null,
          ogTitle: form.ogTitle || null,
          ogImage: form.ogImage || null,
          customSchema: form.customSchema || null,
          categoryId: form.categoryId || null,
          serviceId: form.serviceId || null,
          status,
        },
      );

      toast(status === "PUBLISHED" ? "Case study published." : "Draft saved.");

      if (isNew) {
        router.push(`/admin/case-studies/${saved.id}`);
      } else {
        router.refresh();
      }
    } catch (error) {
      toast(
        error instanceof Error ? error.message : "Unable to save case study.",
      );
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <div className="space-y-6">
      <EditorActionBar
        isSaving={isSaving}
        onSaveDraft={() => save("DRAFT")}
        onPublish={() => save("PUBLISHED")}
        publishLabel={form.status === "PUBLISHED" ? "Update Live" : "Publish"}
        previewHref={previewHref}
      />

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1.7fr)_minmax(320px,0.95fr)]">
        <div className="space-y-6">
          <EditorSection
            title="Project Snapshot"
            description="Core identity, client context, and summary information."
          >
            <div className="space-y-5">
              <div className="grid gap-5 lg:grid-cols-2">
                <div className="space-y-2">
                  <Label className="text-xs text-[var(--admin-text-secondary)]">
                    Title
                  </Label>
                  <Input
                    value={form.title}
                    onChange={(event) => updateField("title", event.target.value)}
                    className="border-[var(--admin-border)] bg-[var(--admin-bg)] text-[var(--admin-text)]"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-xs text-[var(--admin-text-secondary)]">
                    Slug
                  </Label>
                  <SlugInput
                    value={form.slug}
                    title={form.title}
                    onChange={(value) => updateField("slug", value)}
                    prefix="alphagate.in/case-studies/"
                  />
                </div>
              </div>

              <div className="grid gap-5 lg:grid-cols-2">
                <Input
                  value={form.clientName}
                  onChange={(event) =>
                    updateField("clientName", event.target.value)
                  }
                  className="border-[var(--admin-border)] bg-[var(--admin-bg)] text-[var(--admin-text)]"
                  placeholder="Client name"
                />
                <Input
                  value={form.industry}
                  onChange={(event) => updateField("industry", event.target.value)}
                  className="border-[var(--admin-border)] bg-[var(--admin-bg)] text-[var(--admin-text)]"
                  placeholder="Industry"
                />
                <Input
                  value={form.duration}
                  onChange={(event) => updateField("duration", event.target.value)}
                  className="border-[var(--admin-border)] bg-[var(--admin-bg)] text-[var(--admin-text)]"
                  placeholder="Project duration"
                />
                <Input
                  value={form.year}
                  onChange={(event) => updateField("year", event.target.value)}
                  className="border-[var(--admin-border)] bg-[var(--admin-bg)] text-[var(--admin-text)]"
                  placeholder="2026"
                />
              </div>

              <div className="space-y-2">
                <Label className="text-xs text-[var(--admin-text-secondary)]">
                  Summary
                </Label>
                <Textarea
                  value={form.description}
                  rows={4}
                  onChange={(event) =>
                    updateField("description", event.target.value)
                  }
                  className="border-[var(--admin-border)] bg-[var(--admin-bg)] text-[var(--admin-text)]"
                  placeholder="One concise narrative summary for cards and teasers."
                />
              </div>
            </div>
          </EditorSection>

          <EditorSection
            title="Project Narrative"
            description="Break the story into challenge, solution, and results."
          >
            <div className="space-y-5">
              <div className="space-y-2">
                <Label className="text-xs text-[var(--admin-text-secondary)]">
                  Challenge
                </Label>
                <RichTextEditor
                  value={form.challenge}
                  onChange={(value) => updateField("challenge", value)}
                  placeholder="What was difficult before AlphaGate stepped in?"
                />
              </div>
              <div className="space-y-2">
                <Label className="text-xs text-[var(--admin-text-secondary)]">
                  Solution
                </Label>
                <RichTextEditor
                  value={form.solution}
                  onChange={(value) => updateField("solution", value)}
                  placeholder="Describe the strategy, execution, and build approach."
                />
              </div>
              <div className="space-y-2">
                <Label className="text-xs text-[var(--admin-text-secondary)]">
                  Results
                </Label>
                <RichTextEditor
                  value={form.results}
                  onChange={(value) => updateField("results", value)}
                  placeholder="What changed once the work launched?"
                />
              </div>
            </div>
          </EditorSection>

          <EditorSection
            title="Metrics & Assets"
            description="Headline metric, supporting KPI blocks, and gallery visuals."
          >
            <div className="space-y-5">
              <div className="grid gap-5 lg:grid-cols-2">
                <div className="space-y-2">
                  <Label className="text-xs text-[var(--admin-text-secondary)]">
                    Hero Metric
                  </Label>
                  <Input
                    value={form.metric}
                    onChange={(event) => updateField("metric", event.target.value)}
                    className="border-[var(--admin-border)] bg-[var(--admin-bg)] text-[var(--admin-text)]"
                    placeholder="340% traffic growth"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-xs text-[var(--admin-text-secondary)]">
                    Action Highlights
                  </Label>
                  <TagInput
                    value={form.actions}
                    onChange={(value) => updateField("actions", value)}
                    placeholder="Launch strategy, smart contract audit"
                  />
                </div>
              </div>

              <div className="grid gap-5 lg:grid-cols-2">
                <div className="space-y-2">
                  <Label className="text-xs text-[var(--admin-text-secondary)]">
                    Services Used
                  </Label>
                  <TagInput
                    value={form.services}
                    onChange={(value) => updateField("services", value)}
                    placeholder="Blockchain Development, SEO"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-xs text-[var(--admin-text-secondary)]">
                    Technologies
                  </Label>
                  <TagInput
                    value={form.technologies}
                    onChange={(value) => updateField("technologies", value)}
                    placeholder="Next.js, Solidity, PostgreSQL"
                  />
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <Label className="text-xs text-[var(--admin-text-secondary)]">
                    Result Metrics
                  </Label>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() =>
                      updateField("resultMetrics", [
                        ...form.resultMetrics,
                        { label: "", value: "" },
                      ])
                    }
                  >
                    <Plus className="mr-2 h-4 w-4" />
                    Add Metric
                  </Button>
                </div>
                <div className="space-y-3">
                  {form.resultMetrics.map((metric, index) => (
                    <div
                      key={`metric-${index}`}
                      className="rounded-[24px] border border-[var(--admin-border-subtle)] bg-[var(--admin-bg)] p-4"
                    >
                      <div className="mb-3 flex justify-end">
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon-sm"
                          className="text-[var(--admin-text-muted)] hover:bg-white/5 hover:text-white"
                          onClick={() =>
                            updateField(
                              "resultMetrics",
                              form.resultMetrics.filter(
                                (_, itemIndex) => itemIndex !== index,
                              ),
                            )
                          }
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                      <div className="grid gap-3 lg:grid-cols-2">
                        <Input
                          value={metric.label}
                          onChange={(event) => {
                            const next = [...form.resultMetrics];
                            next[index] = {
                              ...metric,
                              label: event.target.value,
                            };
                            updateField("resultMetrics", next);
                          }}
                          className="border-[var(--admin-border)] bg-transparent text-[var(--admin-text)]"
                          placeholder="Metric label"
                        />
                        <Input
                          value={metric.value}
                          onChange={(event) => {
                            const next = [...form.resultMetrics];
                            next[index] = {
                              ...metric,
                              value: event.target.value,
                            };
                            updateField("resultMetrics", next);
                          }}
                          className="border-[var(--admin-border)] bg-transparent text-[var(--admin-text)]"
                          placeholder="Metric value"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <Label className="text-xs text-[var(--admin-text-secondary)]">
                  Featured Image
                </Label>
                <ImageUploadField
                  value={form.featuredImage}
                  onChange={(value) => updateField("featuredImage", String(value))}
                />
              </div>

              <div className="space-y-2">
                <Label className="text-xs text-[var(--admin-text-secondary)]">
                  Gallery Images
                </Label>
                <ImageUploadField
                  value={form.galleryImages}
                  onChange={(value) =>
                    updateField(
                      "galleryImages",
                      Array.isArray(value) ? value : value ? [value] : [],
                    )
                  }
                  multiple
                  label="Upload gallery images"
                />
              </div>
            </div>
          </EditorSection>
        </div>

        <div className="space-y-6">
          <EditorSection
            title="Publishing"
            description="Status, featured flag, and relationships."
          >
            <div className="space-y-5">
              <div className="space-y-2">
                <Label className="text-xs text-[var(--admin-text-secondary)]">
                  Status
                </Label>
                <Select
                  value={form.status}
                  onValueChange={(value) =>
                    updateField("status", value as "DRAFT" | "PUBLISHED" | "ARCHIVED")
                  }
                >
                  <SelectTrigger className="w-full border-[var(--admin-border)] bg-[var(--admin-bg)] text-[var(--admin-text)]">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="DRAFT">Draft</SelectItem>
                    <SelectItem value="PUBLISHED">Published</SelectItem>
                    <SelectItem value="ARCHIVED">Archived</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label className="text-xs text-[var(--admin-text-secondary)]">
                  Category
                </Label>
                <Select
                  value={form.categoryId || "__none__"}
                  onValueChange={(value) =>
                    updateField("categoryId", value === "__none__" ? "" : value)
                  }
                >
                  <SelectTrigger className="w-full border-[var(--admin-border)] bg-[var(--admin-bg)] text-[var(--admin-text)]">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="__none__">No category</SelectItem>
                    {categories.map((category) => (
                      <SelectItem key={category.id} value={category.id}>
                        {category.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label className="text-xs text-[var(--admin-text-secondary)]">
                  Related Service
                </Label>
                <Select
                  value={form.serviceId || "__none__"}
                  onValueChange={(value) =>
                    updateField("serviceId", value === "__none__" ? "" : value)
                  }
                >
                  <SelectTrigger className="w-full border-[var(--admin-border)] bg-[var(--admin-bg)] text-[var(--admin-text)]">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="__none__">No service</SelectItem>
                    {services.map((service) => (
                      <SelectItem key={service.id} value={service.id}>
                        {service.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="flex items-center justify-between rounded-2xl border border-[var(--admin-border-subtle)] bg-[var(--admin-bg)] px-4 py-3">
                <div>
                  <p className="text-sm font-medium text-[var(--admin-text)]">
                    Featured Story
                  </p>
                  <p className="text-xs text-[var(--admin-text-secondary)]">
                    Highlight this case study in prime slots.
                  </p>
                </div>
                <Switch
                  checked={form.isFeatured}
                  onCheckedChange={(value) => updateField("isFeatured", value)}
                />
              </div>
            </div>
          </EditorSection>

          <EditorSection
            title="SEO"
            description="Search result and social preview tuning."
          >
            <SeoPanel
              metaTitle={form.metaTitle}
              metaDescription={form.metaDescription}
              ogTitle={form.ogTitle}
              slug={`case-studies/${form.slug}`}
              onChange={(field, value) => updateField(field, value)}
            />
          </EditorSection>

          <EditorSection
            title="Advanced"
            description="Optional OG image and schema payload."
          >
            <div className="space-y-5">
              <div className="space-y-2">
                <Label className="text-xs text-[var(--admin-text-secondary)]">
                  OG Image
                </Label>
                <ImageUploadField
                  value={form.ogImage}
                  onChange={(value) => updateField("ogImage", String(value))}
                  label="Upload OG image"
                />
              </div>
              <div className="space-y-2">
                <Label className="text-xs text-[var(--admin-text-secondary)]">
                  Custom Schema
                </Label>
                <Textarea
                  value={form.customSchema}
                  rows={6}
                  onChange={(event) =>
                    updateField("customSchema", event.target.value)
                  }
                  className="border-[var(--admin-border)] bg-[var(--admin-bg)] font-mono text-[var(--admin-text)]"
                />
              </div>
            </div>
          </EditorSection>
        </div>
      </div>
    </div>
  );
}
