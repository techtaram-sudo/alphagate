"use client";

import { useMemo, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import type { Setting, User } from "@prisma/client";
import {
  Globe2,
  Home,
  PlugZap,
  Search,
  ShieldCheck,
} from "lucide-react";

import { saveCollectionItem } from "@/components/admin/forms/helpers";
import { EditorSection } from "@/components/admin/ui/EditorSection";
import { SectionVisibilityPanel } from "@/components/admin/ui/SectionVisibilityPanel";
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
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";

type UserSummary = Pick<
  User,
  "id" | "name" | "email" | "role" | "lastLoginAt" | "isActive"
>;

type SettingMap = Record<string, Setting>;

const generalFields = [
  "site_name",
  "site_tagline",
  "contact_email",
  "contact_phone",
  "address_india",
  "address_usa",
  "social_linkedin",
  "social_twitter",
  "social_github",
];

const seoFields = [
  "meta_title_suffix",
  "default_meta_description",
  "default_og_image",
  "google_site_verification",
];

const settingsTabs = [
  {
    value: "general",
    label: "General",
    description: "Brand, contact, and social details used site-wide.",
    icon: Globe2,
  },
  {
    value: "seo",
    label: "SEO",
    description: "Search defaults, verification tags, and OG settings.",
    icon: Search,
  },
  {
    value: "integrations",
    label: "Integrations",
    description: "Analytics, email, uploads, and environment-backed services.",
    icon: PlugZap,
  },
  {
    value: "homepage",
    label: "Homepage Layout",
    description: "Control which sections are visible on the public homepage.",
    icon: Home,
  },
  {
    value: "access",
    label: "Users & Access",
    description: "Admin accounts, roles, and invite controls.",
    icon: ShieldCheck,
  },
] as const;

export function SettingsEditor({
  settings,
  users,
  homeVisMap,
}: {
  settings: Setting[];
  users: UserSummary[];
  homeVisMap: Record<string, boolean>;
}) {
  const router = useRouter();
  const settingsMap = useMemo<SettingMap>(
    () => Object.fromEntries(settings.map((item) => [item.key, item])),
    [settings],
  );
  const [values, setValues] = useState<Record<string, string>>(
    Object.fromEntries(settings.map((item) => [item.key, item.value])),
  );
  const [invite, setInvite] = useState({
    name: "",
    email: "",
    password: "",
    role: "EDITOR",
  });
  const [isSaving, startSaving] = useTransition();
  const [isInviting, startInviting] = useTransition();

  function updateValue(key: string, value: string) {
    setValues((current) => ({ ...current, [key]: value }));
  }

  function fieldFor(key: string) {
    const item = settingsMap[key];
    return {
      id: item?.id,
      key,
      value: values[key] ?? item?.value ?? "",
      group: item?.group ?? "general",
      label: item?.label ?? key,
      type: item?.type ?? "text",
    };
  }

  function renderSettingField(key: string) {
    const item = settingsMap[key];
    const value = values[key] ?? item?.value ?? "";
    const isTextarea =
      item?.type === "textarea" || key.startsWith("address_") || key === "default_meta_description";

    return (
      <div key={key} className="space-y-2">
        <Label className="text-xs text-[var(--admin-text-secondary)]">
          {item?.label || key}
        </Label>
        {isTextarea ? (
          <Textarea
            value={value}
            rows={4}
            onChange={(event) => updateValue(key, event.target.value)}
            className="border-[var(--admin-border)] bg-[var(--admin-bg)] text-[var(--admin-text)]"
          />
        ) : (
          <Input
            value={value}
            onChange={(event) => updateValue(key, event.target.value)}
            className="border-[var(--admin-border)] bg-[var(--admin-bg)] text-[var(--admin-text)]"
          />
        )}
      </div>
    );
  }

  function saveSettings(keys: string[]) {
    startSaving(async () => {
      try {
        await saveCollectionItem<Setting[]>(
          "/api/admin/settings",
          "PUT",
          { items: keys.map(fieldFor) },
        );
        toast("Settings updated.");
        router.refresh();
      } catch (error) {
        toast(
          error instanceof Error ? error.message : "Unable to save settings.",
        );
      }
    });
  }

  function inviteUser() {
    if (!invite.email || !invite.password) {
      toast("Email and password are required.");
      return;
    }

    startInviting(async () => {
      try {
        await saveCollectionItem("/api/admin/users", "POST", invite);
        toast("User invited.");
        setInvite({ name: "", email: "", password: "", role: "EDITOR" });
        router.refresh();
      } catch (error) {
        toast(error instanceof Error ? error.message : "Unable to invite user.");
      }
    });
  }

  return (
    <Tabs
      defaultValue="general"
      orientation="vertical"
      className="gap-6 xl:flex-row xl:items-start"
    >
      <div className="space-y-4 xl:w-[280px] xl:shrink-0">
        <div className="rounded-[28px] border border-[var(--admin-border-subtle)] bg-[color:rgb(15_23_42_/_0.92)] p-5 shadow-lg shadow-black/20">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--admin-text-muted)]">
            Settings
          </p>
          <h2 className="mt-3 font-display text-xl font-semibold text-[var(--admin-text)]">
            Control the shared system
          </h2>
          <p className="mt-2 text-sm leading-6 text-[var(--admin-text-secondary)]">
            Navigate by responsibility instead of hunting across one long form.
          </p>
        </div>

        <TabsList
          variant="line"
          className="w-full flex-col items-stretch gap-2 rounded-[28px] border border-[var(--admin-border-subtle)] bg-[var(--admin-bg-card)] p-3 xl:sticky xl:top-6"
        >
          {settingsTabs.map((tab) => {
            const Icon = tab.icon;

            return (
              <TabsTrigger
                key={tab.value}
                value={tab.value}
                className="rounded-[20px] border border-transparent px-4 py-3 text-left text-[var(--admin-text-secondary)] data-active:border-[var(--admin-primary)] data-active:bg-[rgba(51,102,255,0.12)] data-active:text-white"
              >
                <div className="flex w-full items-start gap-3">
                  <span className="mt-0.5 rounded-xl bg-white/5 p-2 text-[var(--admin-text)]">
                    <Icon className="h-4 w-4" />
                  </span>
                  <div className="min-w-0 text-left">
                    <p className="text-sm font-semibold">{tab.label}</p>
                    <p className="mt-1 text-xs leading-5 text-[var(--admin-text-muted)]">
                      {tab.description}
                    </p>
                  </div>
                </div>
              </TabsTrigger>
            );
          })}
        </TabsList>
      </div>

      <div className="min-w-0 flex-1">
      <TabsContent value="general">
        <EditorSection
          title="General Settings"
          description="Brand, contact, and social configuration used across the site."
        >
          <div className="grid gap-5 lg:grid-cols-2">
            {generalFields.map(renderSettingField)}
          </div>
          <div className="mt-6">
            <Button
              onClick={() => saveSettings(generalFields)}
              disabled={isSaving}
              className="bg-[var(--admin-primary)] text-white hover:bg-[var(--admin-primary-hover)]"
            >
              {isSaving ? "Saving..." : "Save General Settings"}
            </Button>
          </div>
        </EditorSection>
      </TabsContent>

      <TabsContent value="seo">
        <EditorSection
          title="SEO Settings"
          description="Reusable defaults for metadata and verification."
        >
          <div className="grid gap-5 lg:grid-cols-2">
            {seoFields.map(renderSettingField)}
          </div>
          <div className="mt-6">
            <Button
              onClick={() => saveSettings(seoFields)}
              disabled={isSaving}
              className="bg-[var(--admin-primary)] text-white hover:bg-[var(--admin-primary-hover)]"
            >
              {isSaving ? "Saving..." : "Save SEO Settings"}
            </Button>
          </div>
        </EditorSection>
      </TabsContent>

      <TabsContent value="integrations">
        <EditorSection
          title="Integrations"
          description="Database-backed settings plus environment-provided credentials."
        >
          <div className="grid gap-5 lg:grid-cols-2">
            {renderSettingField("google_analytics_id")}
            <div className="space-y-2">
              <Label className="text-xs text-[var(--admin-text-secondary)]">
                Resend API Key
              </Label>
              <Input
                value={process.env.NEXT_PUBLIC_SITE_NAME ? "Configured in environment" : "Configured in environment"}
                disabled
                className="border-[var(--admin-border)] bg-[var(--admin-bg)] text-[var(--admin-text-muted)]"
              />
            </div>
            <div className="space-y-2">
              <Label className="text-xs text-[var(--admin-text-secondary)]">
                UploadThing App ID
              </Label>
              <Input
                value="Configured in environment"
                disabled
                className="border-[var(--admin-border)] bg-[var(--admin-bg)] text-[var(--admin-text-muted)]"
              />
            </div>
          </div>
          <div className="mt-6">
            <Button
              onClick={() => saveSettings(["google_analytics_id"])}
              disabled={isSaving}
              className="bg-[var(--admin-primary)] text-white hover:bg-[var(--admin-primary-hover)]"
            >
              {isSaving ? "Saving..." : "Save Integration Settings"}
            </Button>
          </div>
        </EditorSection>
      </TabsContent>

      <TabsContent value="homepage">
        <div className="max-w-xl">
          <p className="mb-6 text-sm text-[var(--admin-text-secondary)]">
            Control which sections are visible on the homepage.
            Changes take effect immediately.
          </p>
          <SectionVisibilityPanel
            pageType="HOME"
            initialVisibility={homeVisMap}
          />
        </div>
      </TabsContent>

      <TabsContent value="access">
        <div className="grid gap-6 xl:grid-cols-[minmax(0,1.4fr)_minmax(320px,0.9fr)]">
          <EditorSection
            title="Admin Users"
            description="Current accounts with access to AlphaGate Control."
          >
            <div className="space-y-3">
              {users.map((user) => (
                <div
                  key={user.id}
                  className="flex flex-col justify-between gap-2 rounded-2xl border border-[var(--admin-border-subtle)] bg-[var(--admin-bg)] px-4 py-3 lg:flex-row lg:items-center"
                >
                  <div>
                    <p className="text-sm font-medium text-[var(--admin-text)]">
                      {user.name || "Unnamed user"}
                    </p>
                    <p className="text-xs text-[var(--admin-text-secondary)]">
                      {user.email} • {user.role}
                    </p>
                  </div>
                  <p className="text-xs text-[var(--admin-text-muted)]">
                    {user.lastLoginAt
                      ? new Date(user.lastLoginAt).toLocaleDateString("en-US")
                      : "Never logged in"}
                  </p>
                </div>
              ))}
            </div>
          </EditorSection>

          <EditorSection
            title="Invite User"
            description="Create a new admin account with a starting role."
          >
            <div className="space-y-5">
              <div className="space-y-2">
                <Label className="text-xs text-[var(--admin-text-secondary)]">
                  Name
                </Label>
                <Input
                  value={invite.name}
                  onChange={(event) =>
                    setInvite((current) => ({ ...current, name: event.target.value }))
                  }
                  className="border-[var(--admin-border)] bg-[var(--admin-bg)] text-[var(--admin-text)]"
                />
              </div>
              <div className="space-y-2">
                <Label className="text-xs text-[var(--admin-text-secondary)]">
                  Email
                </Label>
                <Input
                  value={invite.email}
                  onChange={(event) =>
                    setInvite((current) => ({ ...current, email: event.target.value }))
                  }
                  className="border-[var(--admin-border)] bg-[var(--admin-bg)] text-[var(--admin-text)]"
                />
              </div>
              <div className="space-y-2">
                <Label className="text-xs text-[var(--admin-text-secondary)]">
                  Password
                </Label>
                <Input
                  type="password"
                  value={invite.password}
                  onChange={(event) =>
                    setInvite((current) => ({
                      ...current,
                      password: event.target.value,
                    }))
                  }
                  className="border-[var(--admin-border)] bg-[var(--admin-bg)] text-[var(--admin-text)]"
                />
              </div>
              <div className="space-y-2">
                <Label className="text-xs text-[var(--admin-text-secondary)]">
                  Role
                </Label>
                <Select
                  value={invite.role}
                  onValueChange={(value) =>
                    setInvite((current) => ({ ...current, role: value }))
                  }
                >
                  <SelectTrigger className="w-full border-[var(--admin-border)] bg-[var(--admin-bg)] text-[var(--admin-text)]">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="SUPER_ADMIN">Super Admin</SelectItem>
                    <SelectItem value="ADMIN">Admin</SelectItem>
                    <SelectItem value="EDITOR">Editor</SelectItem>
                    <SelectItem value="VIEWER">Viewer</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <Button
                onClick={inviteUser}
                disabled={isInviting}
                className="w-full bg-[var(--admin-primary)] text-white hover:bg-[var(--admin-primary-hover)]"
              >
                {isInviting ? "Inviting..." : "Invite User"}
              </Button>
            </div>
          </EditorSection>
        </div>
      </TabsContent>
      </div>
    </Tabs>
  );
}
