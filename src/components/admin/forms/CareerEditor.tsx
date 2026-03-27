"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import type { Career } from "@prisma/client";

import { EditorActionBar } from "@/components/admin/ui/EditorActionBar";
import { EditorSection } from "@/components/admin/ui/EditorSection";
import { RichTextEditor } from "@/components/admin/ui/RichTextEditor";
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

export function CareerEditor({ career }: { career: Career | null }) {
  const router = useRouter();
  const isNew = !career;
  const [isSaving, setIsSaving] = useState(false);
  const [form, setForm] = useState({
    title: career?.title || "",
    department: career?.department || "",
    location: career?.location || "",
    employmentType: career?.employmentType || "FULL_TIME",
    description: career?.description || "<p></p>",
    requirements: career?.requirements || "<p></p>",
    status: career?.status || "OPEN",
  });

  const endpoint = useMemo(
    () => (isNew ? "/api/admin/careers" : `/api/admin/careers/${career.id}`),
    [career, isNew],
  );

  function updateField<K extends keyof typeof form>(field: K, value: (typeof form)[K]) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  async function save(status: "DRAFT" | "OPEN") {
    if (!form.title.trim() || !form.department.trim() || !form.location.trim()) {
      toast("Title, department, and location are required.");
      return;
    }

    setIsSaving(true);

    try {
      const saved = await saveCollectionItem<{ id: string }>(
        endpoint,
        isNew ? "POST" : "PUT",
        {
          ...form,
          status: status === "DRAFT" ? "DRAFT" : form.status,
        },
      );

      toast("Career role saved.");
      if (isNew) {
        router.push(`/admin/careers/${saved.id}`);
      } else {
        router.refresh();
      }
    } catch (error) {
      toast(error instanceof Error ? error.message : "Unable to save career.");
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <div className="space-y-6">
      <EditorActionBar
        isSaving={isSaving}
        onSaveDraft={() => save("DRAFT")}
        onPublish={() => save("OPEN")}
        publishLabel={form.status === "OPEN" ? "Update Role" : "Publish Role"}
      />

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1.55fr)_minmax(320px,0.95fr)]">
        <div className="space-y-6">
          <EditorSection title="Role Basics" description="Hiring overview and metadata.">
            <div className="grid gap-5 lg:grid-cols-2">
              <div className="space-y-2">
                <Label className="text-xs text-[var(--admin-text-secondary)]">Title</Label>
                <Input value={form.title} onChange={(event) => updateField("title", event.target.value)} className="border-[var(--admin-border)] bg-[var(--admin-bg)] text-[var(--admin-text)]" />
              </div>
              <div className="space-y-2">
                <Label className="text-xs text-[var(--admin-text-secondary)]">Department</Label>
                <Input value={form.department} onChange={(event) => updateField("department", event.target.value)} className="border-[var(--admin-border)] bg-[var(--admin-bg)] text-[var(--admin-text)]" />
              </div>
              <div className="space-y-2">
                <Label className="text-xs text-[var(--admin-text-secondary)]">Location</Label>
                <Input value={form.location} onChange={(event) => updateField("location", event.target.value)} className="border-[var(--admin-border)] bg-[var(--admin-bg)] text-[var(--admin-text)]" />
              </div>
              <div className="space-y-2">
                <Label className="text-xs text-[var(--admin-text-secondary)]">Employment Type</Label>
                <Select value={form.employmentType} onValueChange={(value) => updateField("employmentType", value as typeof form.employmentType)}>
                  <SelectTrigger className="w-full border-[var(--admin-border)] bg-[var(--admin-bg)] text-[var(--admin-text)]">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="FULL_TIME">Full-time</SelectItem>
                    <SelectItem value="PART_TIME">Part-time</SelectItem>
                    <SelectItem value="CONTRACT">Contract</SelectItem>
                    <SelectItem value="FREELANCE">Freelance</SelectItem>
                    <SelectItem value="INTERNSHIP">Internship</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </EditorSection>

          <EditorSection title="Description" description="Role mission and responsibilities.">
            <RichTextEditor value={form.description} onChange={(value) => updateField("description", value)} placeholder="Describe the role, mission, and daily scope." />
          </EditorSection>

          <EditorSection title="Requirements" description="Skills, qualifications, and expectations.">
            <RichTextEditor value={form.requirements} onChange={(value) => updateField("requirements", value)} placeholder="Outline the ideal candidate profile." />
          </EditorSection>
        </div>

        <div className="space-y-6">
          <EditorSection title="Status" description="Control how the vacancy is shown publicly.">
            <div className="space-y-2">
              <Label className="text-xs text-[var(--admin-text-secondary)]">Job Status</Label>
              <Select value={form.status} onValueChange={(value) => updateField("status", value as typeof form.status)}>
                <SelectTrigger className="w-full border-[var(--admin-border)] bg-[var(--admin-bg)] text-[var(--admin-text)]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="OPEN">Open</SelectItem>
                  <SelectItem value="CLOSED">Closed</SelectItem>
                  <SelectItem value="DRAFT">Draft</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </EditorSection>
        </div>
      </div>
    </div>
  );
}
