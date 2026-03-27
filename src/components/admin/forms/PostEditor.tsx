"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import type { Prisma } from "@prisma/client";

import { EditorActionBar } from "@/components/admin/ui/EditorActionBar";
import { EditorSection } from "@/components/admin/ui/EditorSection";
import { ImageUploadField } from "@/components/admin/ui/ImageUploadField";
import { RichTextEditor } from "@/components/admin/ui/RichTextEditor";
import { SeoPanel } from "@/components/admin/ui/SeoPanel";
import { SlugInput } from "@/components/admin/ui/SlugInput";
import { TagInput } from "@/components/admin/ui/TagInput";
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

type PostWithRelations = Prisma.PostGetPayload<{
  include: {
    author: true;
    category: true;
  };
}>;

type Option = {
  id: string;
  name: string;
};

interface PostEditorProps {
  post: PostWithRelations | null;
  authors: Option[];
  categories: Option[];
}

export function PostEditor({ post, authors, categories }: PostEditorProps) {
  const router = useRouter();
  const isNew = !post;
  const [isSaving, setIsSaving] = useState(false);
  const [form, setForm] = useState({
    title: post?.title || "",
    slug: post?.slug || "",
    excerpt: post?.excerpt || "",
    content: post?.content || "<p></p>",
    featuredImage: post?.featuredImage || "",
    imageAlt: post?.imageAlt || "",
    tags: post?.tags || [],
    status: post?.status || "DRAFT",
    authorId: post?.authorId || authors[0]?.id || "",
    categoryId: post?.categoryId || "",
    metaTitle: post?.metaTitle || "",
    metaDescription: post?.metaDescription || "",
    ogTitle: post?.ogTitle || "",
    ogImage: post?.ogImage || "",
    customCode: post?.customCode || "",
    customSchema: post?.customSchema || "",
  });

  const endpoint = useMemo(
    () => (isNew ? "/api/admin/posts" : `/api/admin/posts/${post.id}`),
    [isNew, post],
  );
  const previewHref = !isNew ? buildAdminPreviewHref("posts", post.id) : null;

  function updateField<K extends keyof typeof form>(field: K, value: (typeof form)[K]) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  async function save(status: "DRAFT" | "PUBLISHED") {
    if (!form.title.trim() || !form.slug.trim() || !form.authorId) {
      toast("Title, slug, and author are required.");
      return;
    }

    setIsSaving(true);

    try {
      const payload = {
        ...form,
        excerpt: form.excerpt || null,
        featuredImage: form.featuredImage || null,
        imageAlt: form.imageAlt || null,
        categoryId: form.categoryId || null,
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

      toast(status === "PUBLISHED" ? "Post published." : "Draft saved.");

      if (isNew) {
        router.push(`/admin/posts/${saved.id}`);
      } else {
        router.refresh();
      }
    } catch (error) {
      toast(error instanceof Error ? error.message : "Unable to save post.");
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
            title="Story Setup"
            description="Core post metadata and editorial framing."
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
                  placeholder="How AlphaGate built..."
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
                  prefix="alphagate.in/blog/"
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
                  placeholder="Summarize the piece in two useful sentences."
                />
              </div>
            </div>
          </EditorSection>

          <EditorSection
            title="Content"
            description="Write and structure the article body."
          >
            <RichTextEditor
              value={form.content}
              onChange={(value) => updateField("content", value)}
              placeholder="Start with the main insight, then unpack the story."
            />
          </EditorSection>

          <EditorSection
            title="Media & Tags"
            description="Featured visual, image alt text, and topical tags."
          >
            <div className="space-y-5">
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
                  Image Alt
                </Label>
                <Input
                  value={form.imageAlt}
                  onChange={(event) => updateField("imageAlt", event.target.value)}
                  className="border-[var(--admin-border)] bg-[var(--admin-bg)] text-[var(--admin-text)]"
                  placeholder="Describe the featured visual for accessibility"
                />
              </div>
              <div className="space-y-2">
                <Label className="text-xs text-[var(--admin-text-secondary)]">
                  Tags
                </Label>
                <TagInput
                  value={form.tags}
                  onChange={(value) => updateField("tags", value)}
                  placeholder="blockchain, defi, launch strategy"
                />
              </div>
            </div>
          </EditorSection>
        </div>

        <div className="space-y-6">
          <EditorSection
            title="Publishing"
            description="Status and taxonomy settings."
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
                    <SelectValue placeholder="Select status" />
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
                  Author
                </Label>
                <Select value={form.authorId} onValueChange={(value) => updateField("authorId", value)}>
                  <SelectTrigger className="w-full border-[var(--admin-border)] bg-[var(--admin-bg)] text-[var(--admin-text)]">
                    <SelectValue placeholder="Select author" />
                  </SelectTrigger>
                  <SelectContent>
                    {authors.map((author) => (
                      <SelectItem key={author.id} value={author.id}>
                        {author.name}
                      </SelectItem>
                    ))}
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
                    <SelectValue placeholder="Select category" />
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
              slug={`blog/${form.slug}`}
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
