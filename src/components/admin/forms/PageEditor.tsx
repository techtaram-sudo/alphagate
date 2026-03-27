"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import type { Page } from "@prisma/client";

import { EditorActionBar } from "@/components/admin/ui/EditorActionBar";
import { EditorSection } from "@/components/admin/ui/EditorSection";
import { ImageUploadField } from "@/components/admin/ui/ImageUploadField";
import { RichTextEditor } from "@/components/admin/ui/RichTextEditor";
import { SeoPanel } from "@/components/admin/ui/SeoPanel";
import { SlugInput } from "@/components/admin/ui/SlugInput";
import { saveCollectionItem } from "@/components/admin/forms/helpers";
import { toast } from "@/components/ui/toast";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { buildAdminPreviewHref } from "@/lib/admin-preview";

export function PageEditor({ page }: { page: Page | null }) {
  const router = useRouter();
  const isNew = !page;
  const [isSaving, setIsSaving] = useState(false);
  const [form, setForm] = useState({
    title: page?.title || "",
    slug: page?.slug || "",
    path: page?.path || "",
    excerpt: page?.excerpt || "",
    content: page?.content || "<p></p>",
    featuredImage: page?.featuredImage || "",
    status: page?.status || "DRAFT",
    metaTitle: page?.metaTitle || "",
    metaDescription: page?.metaDescription || "",
    ogTitle: page?.ogTitle || "",
    ogImage: page?.ogImage || "",
    customCode: page?.customCode || "",
    customSchema: page?.customSchema || "",
  });

  const endpoint = useMemo(
    () => (isNew ? "/api/admin/pages" : `/api/admin/pages/${page.id}`),
    [isNew, page],
  );
  const previewHref = !isNew ? buildAdminPreviewHref("pages", page.id) : null;

  function updateField<K extends keyof typeof form>(field: K, value: (typeof form)[K]) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  async function save(status: "DRAFT" | "PUBLISHED") {
    if (!form.title.trim() || !form.slug.trim() || !form.path.trim()) {
      toast("Title, slug, and path are required.");
      return;
    }

    setIsSaving(true);

    try {
      const payload = {
        ...form,
        excerpt: form.excerpt || null,
        content: form.content || null,
        featuredImage: form.featuredImage || null,
        metaTitle: form.metaTitle || null,
        metaDescription: form.metaDescription || null,
        ogTitle: form.ogTitle || null,
        ogImage: form.ogImage || null,
        customCode: form.customCode || null,
        customSchema: form.customSchema || null,
        status,
      };

      const saved = await saveCollectionItem<{ id: string }>(
        endpoint,
        isNew ? "POST" : "PUT",
        payload,
      );

      toast(status === "PUBLISHED" ? "Page published." : "Draft saved.");

      if (isNew) {
        router.push(`/admin/pages/${saved.id}`);
      } else {
        router.refresh();
      }
    } catch (error) {
      toast(error instanceof Error ? error.message : "Unable to save page.");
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

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1.65fr)_minmax(320px,0.95fr)]">
        <div className="space-y-6">
          <EditorSection
            title="Page Setup"
            description="Title, route, summary, and core content."
          >
            <div className="space-y-5">
              <div className="space-y-2">
                <Label className="text-xs text-[var(--admin-text-secondary)]">
                  Title
                </Label>
                <Input
                  value={form.title}
                  onChange={(event) => updateField("title", event.target.value)}
                  className="h-12 border-[var(--admin-border)] bg-[var(--admin-bg)] text-base text-[var(--admin-text)]"
                  placeholder="About AlphaGate"
                />
              </div>
              <div className="space-y-2">
                <Label className="text-xs text-[var(--admin-text-secondary)]">
                  Slug
                </Label>
                <SlugInput
                  value={form.slug}
                  title={form.title}
                  onChange={(value) => {
                    updateField("slug", value);
                    if (!form.path || form.path === `/${form.slug}`) {
                      updateField("path", `/${value}`);
                    }
                  }}
                />
              </div>
              <div className="space-y-2">
                <Label className="text-xs text-[var(--admin-text-secondary)]">
                  Path
                </Label>
                <Input
                  value={form.path}
                  onChange={(event) => updateField("path", event.target.value)}
                  className="border-[var(--admin-border)] bg-[var(--admin-bg)] text-[var(--admin-text)]"
                  placeholder="/about"
                />
              </div>
              <div className="space-y-2">
                <Label className="text-xs text-[var(--admin-text-secondary)]">
                  Excerpt
                </Label>
                <Textarea
                  value={form.excerpt}
                  rows={4}
                  onChange={(event) => updateField("excerpt", event.target.value)}
                  className="resize-none border-[var(--admin-border)] bg-[var(--admin-bg)] text-[var(--admin-text)]"
                  placeholder="What should users understand before opening the page?"
                />
              </div>
            </div>
          </EditorSection>

          <EditorSection
            title="Body Content"
            description="Rich text content for this page."
          >
            <RichTextEditor
              value={form.content}
              onChange={(value) => updateField("content", value)}
              placeholder="Compose the page body here."
            />
          </EditorSection>

          <EditorSection
            title="Hero Media"
            description="Optional featured visual for this page."
          >
            <ImageUploadField
              value={form.featuredImage}
              onChange={(value) => updateField("featuredImage", String(value))}
            />
          </EditorSection>
        </div>

        <div className="space-y-6">
          <EditorSection
            title="Publishing"
            description="Control the page status."
          >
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
                  <SelectValue placeholder="Select status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="DRAFT">Draft</SelectItem>
                  <SelectItem value="PUBLISHED">Published</SelectItem>
                  <SelectItem value="ARCHIVED">Archived</SelectItem>
                </SelectContent>
              </Select>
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
              slug={form.path.replace(/^\/+/, "")}
              onChange={(field, value) => updateField(field, value)}
            />
          </EditorSection>

          <EditorSection
            title="Advanced"
            description="Optional OG image and custom head snippets."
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
                  Custom Head Code
                </Label>
                <Textarea
                  value={form.customCode}
                  rows={4}
                  onChange={(event) => updateField("customCode", event.target.value)}
                  className="border-[var(--admin-border)] bg-[var(--admin-bg)] font-mono text-[var(--admin-text)]"
                  placeholder="<script>...</script>"
                />
              </div>
              <div className="space-y-2">
                <Label className="text-xs text-[var(--admin-text-secondary)]">
                  Custom Schema
                </Label>
                <Textarea
                  value={form.customSchema}
                  rows={5}
                  onChange={(event) => updateField("customSchema", event.target.value)}
                  className="border-[var(--admin-border)] bg-[var(--admin-bg)] font-mono text-[var(--admin-text)]"
                  placeholder='{"@context":"https://schema.org"}'
                />
              </div>
            </div>
          </EditorSection>
        </div>
      </div>
    </div>
  );
}
