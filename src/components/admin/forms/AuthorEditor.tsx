"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import type { Author } from "@prisma/client";

import { EditorActionBar } from "@/components/admin/ui/EditorActionBar";
import { EditorSection } from "@/components/admin/ui/EditorSection";
import { ImageUploadField } from "@/components/admin/ui/ImageUploadField";
import { RichTextEditor } from "@/components/admin/ui/RichTextEditor";
import { SlugInput } from "@/components/admin/ui/SlugInput";
import { TagInput } from "@/components/admin/ui/TagInput";
import { saveCollectionItem } from "@/components/admin/forms/helpers";
import { toast } from "@/components/ui/toast";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { buildAdminPreviewHref } from "@/lib/admin-preview";

export function AuthorEditor({ author }: { author: Author | null }) {
  const router = useRouter();
  const isNew = !author;
  const [isSaving, setIsSaving] = useState(false);
  const [form, setForm] = useState({
    name: author?.name || "",
    slug: author?.slug || "",
    email: author?.email || "",
    role: author?.role || "",
    bio: author?.bio || "",
    bioRich: author?.bioRich || "<p></p>",
    avatar: author?.avatar || "",
    linkedinUrl: author?.linkedinUrl || "",
    twitterUrl: author?.twitterUrl || "",
    githubUrl: author?.githubUrl || "",
    websiteUrl: author?.websiteUrl || "",
    expertise: author?.expertise || [],
    isActive: author?.isActive ?? true,
    metaTitle: author?.metaTitle || "",
    metaDescription: author?.metaDescription || "",
    ogImage: author?.ogImage || "",
    customSchema: author?.customSchema || "",
  });

  const endpoint = useMemo(
    () => (isNew ? "/api/admin/authors" : `/api/admin/authors/${author.id}`),
    [author, isNew],
  );
  const previewHref = !isNew ? buildAdminPreviewHref("authors", author.id) : null;

  function updateField<K extends keyof typeof form>(field: K, value: (typeof form)[K]) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  async function save() {
    if (!form.name.trim() || !form.slug.trim()) {
      toast("Name and slug are required.");
      return;
    }

    setIsSaving(true);

    try {
      const saved = await saveCollectionItem<{ id: string }>(
        endpoint,
        isNew ? "POST" : "PUT",
        {
          ...form,
          email: form.email || null,
          role: form.role || null,
          bio: form.bio || null,
          bioRich: form.bioRich || null,
          avatar: form.avatar || null,
          linkedinUrl: form.linkedinUrl || null,
          twitterUrl: form.twitterUrl || null,
          githubUrl: form.githubUrl || null,
          websiteUrl: form.websiteUrl || null,
          metaTitle: form.metaTitle || null,
          metaDescription: form.metaDescription || null,
          ogImage: form.ogImage || null,
          customSchema: form.customSchema || null,
        },
      );

      toast("Author saved.");
      if (isNew) {
        router.push(`/admin/authors/${saved.id}`);
      } else {
        router.refresh();
      }
    } catch (error) {
      toast(error instanceof Error ? error.message : "Unable to save author.");
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <div className="space-y-6">
      <EditorActionBar
        isSaving={isSaving}
        onSaveDraft={save}
        onPublish={save}
        draftLabel="Save Changes"
        publishLabel="Save & Refresh"
        previewHref={previewHref}
      />

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1.5fr)_minmax(320px,0.95fr)]">
        <div className="space-y-6">
          <EditorSection title="Profile" description="Identity, byline, and short author bio.">
            <div className="space-y-5">
              <div className="grid gap-5 lg:grid-cols-2">
                <div className="space-y-2">
                  <Label className="text-xs text-[var(--admin-text-secondary)]">Name</Label>
                  <Input value={form.name} onChange={(event) => updateField("name", event.target.value)} className="border-[var(--admin-border)] bg-[var(--admin-bg)] text-[var(--admin-text)]" />
                </div>
                <div className="space-y-2">
                  <Label className="text-xs text-[var(--admin-text-secondary)]">Slug</Label>
                  <SlugInput value={form.slug} title={form.name} onChange={(value) => updateField("slug", value)} prefix="alphagate.in/authors/" />
                </div>
              </div>

              <div className="grid gap-5 lg:grid-cols-2">
                <div className="space-y-2">
                  <Label className="text-xs text-[var(--admin-text-secondary)]">Email</Label>
                  <Input value={form.email} onChange={(event) => updateField("email", event.target.value)} className="border-[var(--admin-border)] bg-[var(--admin-bg)] text-[var(--admin-text)]" />
                </div>
                <div className="space-y-2">
                  <Label className="text-xs text-[var(--admin-text-secondary)]">Role</Label>
                  <Input value={form.role} onChange={(event) => updateField("role", event.target.value)} className="border-[var(--admin-border)] bg-[var(--admin-bg)] text-[var(--admin-text)]" placeholder="Content Strategist" />
                </div>
              </div>

              <div className="space-y-2">
                <Label className="text-xs text-[var(--admin-text-secondary)]">Short Bio</Label>
                <Textarea value={form.bio} rows={4} onChange={(event) => updateField("bio", event.target.value)} className="border-[var(--admin-border)] bg-[var(--admin-bg)] text-[var(--admin-text)]" />
              </div>
            </div>
          </EditorSection>

          <EditorSection title="Full Bio" description="Long-form author bio for profile pages.">
            <RichTextEditor value={form.bioRich} onChange={(value) => updateField("bioRich", value)} placeholder="Tell the story behind this author and their expertise." />
          </EditorSection>

          <EditorSection title="Expertise & Links" description="Topic tags and social destinations.">
            <div className="space-y-5">
              <div className="space-y-2">
                <Label className="text-xs text-[var(--admin-text-secondary)]">Expertise</Label>
                <TagInput value={form.expertise} onChange={(value) => updateField("expertise", value)} placeholder="Blockchain, Web3, SEO" />
              </div>
              <div className="grid gap-5 lg:grid-cols-2">
                <Input value={form.linkedinUrl} onChange={(event) => updateField("linkedinUrl", event.target.value)} className="border-[var(--admin-border)] bg-[var(--admin-bg)] text-[var(--admin-text)]" placeholder="LinkedIn URL" />
                <Input value={form.twitterUrl} onChange={(event) => updateField("twitterUrl", event.target.value)} className="border-[var(--admin-border)] bg-[var(--admin-bg)] text-[var(--admin-text)]" placeholder="Twitter / X URL" />
                <Input value={form.githubUrl} onChange={(event) => updateField("githubUrl", event.target.value)} className="border-[var(--admin-border)] bg-[var(--admin-bg)] text-[var(--admin-text)]" placeholder="GitHub URL" />
                <Input value={form.websiteUrl} onChange={(event) => updateField("websiteUrl", event.target.value)} className="border-[var(--admin-border)] bg-[var(--admin-bg)] text-[var(--admin-text)]" placeholder="Website URL" />
              </div>
            </div>
          </EditorSection>
        </div>

        <div className="space-y-6">
          <EditorSection title="Avatar & Status" description="Profile media and visibility.">
            <div className="space-y-5">
              <div className="space-y-2">
                <Label className="text-xs text-[var(--admin-text-secondary)]">Avatar</Label>
                <ImageUploadField value={form.avatar} onChange={(value) => updateField("avatar", String(value))} label="Upload avatar" />
              </div>
              <div className="flex items-center justify-between rounded-2xl border border-[var(--admin-border-subtle)] bg-[var(--admin-bg)] px-4 py-3">
                <div>
                  <p className="text-sm font-medium text-[var(--admin-text)]">Active profile</p>
                  <p className="text-xs text-[var(--admin-text-secondary)]">Show this author on the site and in selectors.</p>
                </div>
                <Switch checked={form.isActive} onCheckedChange={(value) => updateField("isActive", value)} />
              </div>
            </div>
          </EditorSection>

          <EditorSection title="Search Metadata" description="Search snippet tuning for this author profile.">
            <div className="space-y-5">
              <div className="space-y-2">
                <Label className="text-xs text-[var(--admin-text-secondary)]">Meta Title</Label>
                <Input value={form.metaTitle} onChange={(event) => updateField("metaTitle", event.target.value)} className="border-[var(--admin-border)] bg-[var(--admin-bg)] text-[var(--admin-text)]" />
              </div>
              <div className="space-y-2">
                <Label className="text-xs text-[var(--admin-text-secondary)]">Meta Description</Label>
                <Textarea value={form.metaDescription} rows={4} onChange={(event) => updateField("metaDescription", event.target.value)} className="border-[var(--admin-border)] bg-[var(--admin-bg)] text-[var(--admin-text)]" />
              </div>
              <div className="space-y-2">
                <Label className="text-xs text-[var(--admin-text-secondary)]">OG Image</Label>
                <ImageUploadField value={form.ogImage} onChange={(value) => updateField("ogImage", String(value))} label="Upload OG image" />
              </div>
              <div className="space-y-2">
                <Label className="text-xs text-[var(--admin-text-secondary)]">Custom Schema</Label>
                <Textarea value={form.customSchema} rows={5} onChange={(event) => updateField("customSchema", event.target.value)} className="border-[var(--admin-border)] bg-[var(--admin-bg)] font-mono text-[var(--admin-text)]" />
              </div>
            </div>
          </EditorSection>
        </div>
      </div>
    </div>
  );
}
