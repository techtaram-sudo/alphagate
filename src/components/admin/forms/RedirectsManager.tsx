"use client";

import { useMemo, useState, useTransition } from "react";
import type { Redirect } from "@prisma/client";
import { ArrowLeftRight, Plus, RotateCcw, Save, Trash2 } from "lucide-react";

import { EditorSection } from "@/components/admin/ui/EditorSection";
import { StatusBadge } from "@/components/admin/ui/StatusBadge";
import { saveCollectionItem } from "@/components/admin/forms/helpers";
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
import { toast } from "@/components/ui/toast";
import type { ApiResponse } from "@/types";

type RedirectForm = {
  from: string;
  to: string;
  statusCode: "PERMANENT" | "TEMPORARY";
  isActive: boolean;
};

const emptyForm: RedirectForm = {
  from: "",
  to: "",
  statusCode: "PERMANENT",
  isActive: true,
};

function toFormValue(item?: Redirect | null): RedirectForm {
  if (!item) {
    return { ...emptyForm };
  }

  return {
    from: item.from,
    to: item.to,
    statusCode: item.statusCode,
    isActive: item.isActive,
  };
}

export function RedirectsManager({ redirects }: { redirects: Redirect[] }) {
  const [items, setItems] = useState(redirects);
  const [selectedId, setSelectedId] = useState<string | null>(redirects[0]?.id ?? null);
  const [form, setForm] = useState<RedirectForm>(toFormValue(redirects[0]));
  const [isSaving, startSaving] = useTransition();
  const [isDeleting, startDeleting] = useTransition();

  const selectedRedirect = useMemo(
    () => items.find((item) => item.id === selectedId) ?? null,
    [items, selectedId],
  );

  function selectRedirect(item: Redirect) {
    setSelectedId(item.id);
    setForm(toFormValue(item));
  }

  function startNewRedirect() {
    setSelectedId(null);
    setForm({ ...emptyForm });
  }

  function updateField<K extends keyof RedirectForm>(field: K, value: RedirectForm[K]) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  function resetForm() {
    setForm(toFormValue(selectedRedirect));
  }

  function saveRedirect() {
    if (!form.from.trim().startsWith("/")) {
      toast("Source path must start with /");
      return;
    }

    if (!form.to.trim()) {
      toast("Destination is required.");
      return;
    }

    startSaving(async () => {
      try {
        const saved = await saveCollectionItem<Redirect>(
          selectedId ? `/api/admin/redirects/${selectedId}` : "/api/admin/redirects",
          selectedId ? "PUT" : "POST",
          form,
        );

        setItems((current) => {
          if (selectedId) {
            return current.map((item) => (item.id === saved.id ? saved : item));
          }

          return [saved, ...current];
        });
        setSelectedId(saved.id);
        setForm(toFormValue(saved));
        toast(selectedId ? "Redirect updated." : "Redirect created.");
      } catch (error) {
        toast(error instanceof Error ? error.message : "Unable to save redirect.");
      }
    });
  }

  function deleteRedirect() {
    if (!selectedId) {
      return;
    }

    startDeleting(async () => {
      try {
        const response = await fetch(`/api/admin/redirects/${selectedId}`, {
          method: "DELETE",
        });
        const payload = (await response.json()) as ApiResponse<{ deleted: boolean }>;

        if (!response.ok || !payload.success) {
          throw new Error(payload.error || "Unable to delete redirect.");
        }

        const nextItems = items.filter((item) => item.id !== selectedId);
        setItems(nextItems);

        if (nextItems[0]) {
          setSelectedId(nextItems[0].id);
          setForm(toFormValue(nextItems[0]));
        } else {
          startNewRedirect();
        }

        toast("Redirect removed.");
      } catch (error) {
        toast(error instanceof Error ? error.message : "Unable to delete redirect.");
      }
    });
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 rounded-[24px] border border-[var(--admin-border-subtle)] bg-[color:rgb(15_23_42_/_0.92)] px-4 py-4 shadow-lg shadow-black/20 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="text-sm font-medium text-[var(--admin-text)]">
            Manage redirect rules
          </p>
          <p className="text-xs text-[var(--admin-text-secondary)]">
            Add path migrations, update their status, and remove outdated rules from one place.
          </p>
        </div>
        <Button
          type="button"
          onClick={startNewRedirect}
          className="bg-[var(--admin-primary)] text-white hover:bg-[var(--admin-primary-hover)]"
        >
          <Plus className="mr-2 h-4 w-4" />
          New Redirect
        </Button>
      </div>

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1.2fr)_minmax(320px,0.95fr)]">
        <EditorSection
          title="Redirect Rules"
          description="Select a rule to edit it, or create a new one from the action bar."
        >
          {items.length === 0 ? (
            <div className="rounded-[24px] border border-dashed border-[var(--admin-border)] bg-[var(--admin-bg)] px-6 py-10 text-center">
              <ArrowLeftRight className="mx-auto h-10 w-10 text-[var(--admin-text-muted)]" />
              <h3 className="mt-4 font-display text-lg font-semibold text-[var(--admin-text)]">
                No redirects configured yet
              </h3>
              <p className="mt-2 text-sm text-[var(--admin-text-secondary)]">
                Create your first rule to handle URL migrations and preserve incoming traffic.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {items.map((item) => {
                const isSelected = item.id === selectedId;

                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => selectRedirect(item)}
                    className={`w-full rounded-[24px] border px-4 py-4 text-left transition ${
                      isSelected
                        ? "border-[var(--admin-primary)] bg-[rgba(51,102,255,0.12)]"
                        : "border-[var(--admin-border-subtle)] bg-[var(--admin-bg)] hover:bg-white/5"
                    }`}
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="truncate font-mono text-sm text-[var(--admin-text)]">
                          {item.from}
                        </p>
                        <p className="mt-2 truncate text-sm text-[var(--admin-text-secondary)]">
                          {item.to}
                        </p>
                      </div>
                      <div className="flex flex-wrap items-center gap-2">
                        <StatusBadge status={item.isActive ? "ACTIVE" : "INACTIVE"} />
                        <span className="rounded-full border border-[var(--admin-border)] px-2 py-1 text-xs text-[var(--admin-text-secondary)]">
                          {item.statusCode === "PERMANENT" ? "301" : "302"}
                        </span>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </EditorSection>

        <EditorSection
          title={selectedId ? "Edit Redirect" : "Create Redirect"}
          description="Use absolute or relative destinations. Source paths should always start with a slash."
        >
          <div className="space-y-5">
            <div className="space-y-2">
              <Label className="text-xs text-[var(--admin-text-secondary)]">From</Label>
              <Input
                value={form.from}
                onChange={(event) => updateField("from", event.target.value)}
                className="border-[var(--admin-border)] bg-[var(--admin-bg)] font-mono text-[var(--admin-text)]"
                placeholder="/old-service-page"
              />
            </div>

            <div className="space-y-2">
              <Label className="text-xs text-[var(--admin-text-secondary)]">To</Label>
              <Input
                value={form.to}
                onChange={(event) => updateField("to", event.target.value)}
                className="border-[var(--admin-border)] bg-[var(--admin-bg)] font-mono text-[var(--admin-text)]"
                placeholder="/services/blockchain-development"
              />
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              <div className="space-y-2">
                <Label className="text-xs text-[var(--admin-text-secondary)]">
                  Redirect Type
                </Label>
                <Select
                  value={form.statusCode}
                  onValueChange={(value) =>
                    updateField("statusCode", value as RedirectForm["statusCode"])
                  }
                >
                  <SelectTrigger className="w-full border-[var(--admin-border)] bg-[var(--admin-bg)] text-[var(--admin-text)]">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="PERMANENT">301 Permanent</SelectItem>
                    <SelectItem value="TEMPORARY">302 Temporary</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="rounded-[24px] border border-[var(--admin-border-subtle)] bg-[var(--admin-bg)] px-4 py-3">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm font-medium text-[var(--admin-text)]">
                      Active redirect
                    </p>
                    <p className="text-xs text-[var(--admin-text-secondary)]">
                      Disable a rule without deleting it.
                    </p>
                  </div>
                  <Switch
                    checked={form.isActive}
                    onCheckedChange={(value) => updateField("isActive", value)}
                  />
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 pt-2">
              <Button
                type="button"
                onClick={saveRedirect}
                disabled={isSaving}
                className="bg-[var(--admin-primary)] text-white hover:bg-[var(--admin-primary-hover)]"
              >
                {isSaving ? (
                  "Saving..."
                ) : (
                  <>
                    <Save className="mr-2 h-4 w-4" />
                    {selectedId ? "Update Redirect" : "Create Redirect"}
                  </>
                )}
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={resetForm}
                disabled={!selectedId}
                className="border-[var(--admin-border)] bg-white/5 text-[var(--admin-text)] hover:bg-white/8"
              >
                <RotateCcw className="mr-2 h-4 w-4" />
                Reset
              </Button>
              {selectedId ? (
                <Button
                  type="button"
                  variant="outline"
                  onClick={deleteRedirect}
                  disabled={isDeleting}
                  className="border-red-500/30 bg-red-500/10 text-red-200 hover:bg-red-500/20"
                >
                  <Trash2 className="mr-2 h-4 w-4" />
                  {isDeleting ? "Removing..." : "Delete"}
                </Button>
              ) : null}
            </div>
          </div>
        </EditorSection>
      </div>
    </div>
  );
}
