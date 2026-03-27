"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import type { TeamMember } from "@prisma/client";

import { EditorActionBar } from "@/components/admin/ui/EditorActionBar";
import { EditorSection } from "@/components/admin/ui/EditorSection";
import { ImageUploadField } from "@/components/admin/ui/ImageUploadField";
import { saveCollectionItem } from "@/components/admin/forms/helpers";
import { toast } from "@/components/ui/toast";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";

export function TeamMemberEditor({ member }: { member: TeamMember | null }) {
  const router = useRouter();
  const isNew = !member;
  const [isSaving, setIsSaving] = useState(false);
  const [form, setForm] = useState({
    name: member?.name || "",
    role: member?.role || "",
    bio: member?.bio || "",
    photo: member?.photo || "",
    linkedinUrl: member?.linkedinUrl || "",
    twitterUrl: member?.twitterUrl || "",
    isLeadership: member?.isLeadership ?? false,
    displayOrder: member?.displayOrder?.toString() || "0",
    isActive: member?.isActive ?? true,
  });

  const endpoint = useMemo(
    () => (isNew ? "/api/admin/team" : `/api/admin/team/${member.id}`),
    [isNew, member],
  );

  function updateField<K extends keyof typeof form>(field: K, value: (typeof form)[K]) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  async function save() {
    if (!form.name.trim() || !form.role.trim()) {
      toast("Name and role are required.");
      return;
    }

    setIsSaving(true);

    try {
      const saved = await saveCollectionItem<{ id: string }>(
        endpoint,
        isNew ? "POST" : "PUT",
        {
          ...form,
          bio: form.bio || null,
          photo: form.photo || null,
          linkedinUrl: form.linkedinUrl || null,
          twitterUrl: form.twitterUrl || null,
          displayOrder: Number(form.displayOrder || 0),
        },
      );

      toast("Team member saved.");
      if (isNew) {
        router.push(`/admin/team/${saved.id}`);
      } else {
        router.refresh();
      }
    } catch (error) {
      toast(error instanceof Error ? error.message : "Unable to save team member.");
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
      />

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1.45fr)_minmax(320px,0.95fr)]">
        <div className="space-y-6">
          <EditorSection title="Profile" description="Public team card information.">
            <div className="space-y-5">
              <div className="grid gap-5 lg:grid-cols-2">
                <div className="space-y-2">
                  <Label className="text-xs text-[var(--admin-text-secondary)]">Name</Label>
                  <Input value={form.name} onChange={(event) => updateField("name", event.target.value)} className="border-[var(--admin-border)] bg-[var(--admin-bg)] text-[var(--admin-text)]" />
                </div>
                <div className="space-y-2">
                  <Label className="text-xs text-[var(--admin-text-secondary)]">Role</Label>
                  <Input value={form.role} onChange={(event) => updateField("role", event.target.value)} className="border-[var(--admin-border)] bg-[var(--admin-bg)] text-[var(--admin-text)]" />
                </div>
              </div>
              <div className="space-y-2">
                <Label className="text-xs text-[var(--admin-text-secondary)]">Bio</Label>
                <Textarea value={form.bio} rows={6} onChange={(event) => updateField("bio", event.target.value)} className="border-[var(--admin-border)] bg-[var(--admin-bg)] text-[var(--admin-text)]" />
              </div>
            </div>
          </EditorSection>

          <EditorSection title="Links" description="External profiles and discovery channels.">
            <div className="grid gap-5 lg:grid-cols-2">
              <Input value={form.linkedinUrl} onChange={(event) => updateField("linkedinUrl", event.target.value)} className="border-[var(--admin-border)] bg-[var(--admin-bg)] text-[var(--admin-text)]" placeholder="LinkedIn URL" />
              <Input value={form.twitterUrl} onChange={(event) => updateField("twitterUrl", event.target.value)} className="border-[var(--admin-border)] bg-[var(--admin-bg)] text-[var(--admin-text)]" placeholder="Twitter / X URL" />
            </div>
          </EditorSection>
        </div>

        <div className="space-y-6">
          <EditorSection title="Photo & Flags" description="Profile media, order, and visibility.">
            <div className="space-y-5">
              <div className="space-y-2">
                <Label className="text-xs text-[var(--admin-text-secondary)]">Photo</Label>
                <ImageUploadField value={form.photo} onChange={(value) => updateField("photo", String(value))} />
              </div>
              <div className="space-y-2">
                <Label className="text-xs text-[var(--admin-text-secondary)]">Display Order</Label>
                <Input value={form.displayOrder} onChange={(event) => updateField("displayOrder", event.target.value)} className="border-[var(--admin-border)] bg-[var(--admin-bg)] text-[var(--admin-text)]" />
              </div>
              <div className="flex items-center justify-between rounded-2xl border border-[var(--admin-border-subtle)] bg-[var(--admin-bg)] px-4 py-3">
                <div>
                  <p className="text-sm font-medium text-[var(--admin-text)]">Leadership badge</p>
                  <p className="text-xs text-[var(--admin-text-secondary)]">Mark this person as part of the leadership team.</p>
                </div>
                <Switch checked={form.isLeadership} onCheckedChange={(value) => updateField("isLeadership", value)} />
              </div>
              <div className="flex items-center justify-between rounded-2xl border border-[var(--admin-border-subtle)] bg-[var(--admin-bg)] px-4 py-3">
                <div>
                  <p className="text-sm font-medium text-[var(--admin-text)]">Active profile</p>
                  <p className="text-xs text-[var(--admin-text-secondary)]">Show this profile on the live site.</p>
                </div>
                <Switch checked={form.isActive} onCheckedChange={(value) => updateField("isActive", value)} />
              </div>
            </div>
          </EditorSection>
        </div>
      </div>
    </div>
  );
}
