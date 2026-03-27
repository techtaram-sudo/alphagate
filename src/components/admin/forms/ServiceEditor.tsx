"use client";

import type { ReactNode } from "react";
import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import type { Prisma } from "@prisma/client";
import { Plus, Trash2 } from "lucide-react";

import { EditorActionBar } from "@/components/admin/ui/EditorActionBar";
import { EditorSection } from "@/components/admin/ui/EditorSection";
import { ImageUploadField } from "@/components/admin/ui/ImageUploadField";
import { RichTextEditor } from "@/components/admin/ui/RichTextEditor";
import { SectionVisibilityPanel } from "@/components/admin/ui/SectionVisibilityPanel";
import { SeoPanel } from "@/components/admin/ui/SeoPanel";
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
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { buildAdminPreviewHref } from "@/lib/admin-preview";

type ServiceWithRelations = Prisma.ServiceGetPayload<{
  include: {
    subServices: true;
    faqs: true;
  };
}>;

type RepeatableField =
  | { label: string; value: string }
  | { title: string; description: string }
  | { title: string; description: string; stat: string }
  | { category: string; items: string[] }
  | { name: string; description: string; priceRange: string; bestFor: string }
  | { title: string; slug: string; description: string }
  | { question: string; answer: string };

type ServiceEditorProps = {
  service: ServiceWithRelations | null;
  visibility: Record<string, boolean>;
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function asString(value: unknown): string {
  return typeof value === "string" ? value : "";
}

function parseObjectArray<T>(
  value: Prisma.JsonValue | null | undefined,
  mapItem: (item: Record<string, unknown>) => T,
): T[] {
  if (!Array.isArray(value)) {
    return [];
  }

  return value.reduce<T[]>((accumulator, item) => {
    if (isRecord(item)) {
      accumulator.push(mapItem(item));
    }

    return accumulator;
  }, []);
}

function RepeatableCard({
  children,
  onRemove,
}: {
  children: ReactNode;
  onRemove: () => void;
}) {
  return (
    <div className="rounded-[24px] border border-[var(--admin-border-subtle)] bg-[var(--admin-bg)] p-4">
      <div className="mb-3 flex justify-end">
        <Button
          type="button"
          variant="ghost"
          size="icon-sm"
          className="text-[var(--admin-text-muted)] hover:bg-white/5 hover:text-white"
          onClick={onRemove}
        >
          <Trash2 className="h-4 w-4" />
        </Button>
      </div>
      <div className="grid gap-3">{children}</div>
    </div>
  );
}

export function ServiceEditor({ service, visibility }: ServiceEditorProps) {
  const router = useRouter();
  const isNew = !service;
  const [isSaving, setIsSaving] = useState(false);
  const [form, setForm] = useState({
    title: service?.title || "",
    slug: service?.slug || "",
    icon: service?.icon || "",
    categoryLabel: service?.categoryLabel || "",
    shortDescription: service?.shortDescription || "",
    answerCapsule: service?.answerCapsule || "",
    description: service?.description || "<p></p>",
    contentHeading: service?.contentHeading || "",
    whatIsTitle: service?.whatIsTitle || "",
    whatIsContent: service?.whatIsContent || "<p></p>",
    marketStat: service?.marketStat || "",
    projectsCount: service?.projectsCount?.toString() || "",
    heroStats: parseObjectArray(service?.heroStats, (item) => ({
      label: asString(item.label),
      value: asString(item.value),
    })),
    targetAudiences: service?.targetAudiences || [],
    painPoints: parseObjectArray(service?.painPoints, (item) => ({
      title: asString(item.title),
      description: asString(item.description),
    })),
    capabilities: parseObjectArray(service?.capabilities, (item) => ({
      title: asString(item.title),
      description: asString(item.description),
    })),
    whyChooseUs: parseObjectArray(service?.whyChooseUs, (item) => ({
      title: asString(item.title),
      description: asString(item.description),
      stat: asString(item.stat),
    })),
    certifications: service?.certifications || [],
    partnerships: service?.partnerships || [],
    keyCapabilities: service?.keyCapabilities || [],
    techStack: parseObjectArray(service?.techStack, (item) => ({
      category: asString(item.category),
      items: Array.isArray(item.items) ? item.items.map(asString).filter(Boolean) : [],
    })),
    engagementModels: parseObjectArray(service?.engagementModels, (item) => ({
      name: asString(item.name) || asString(item.title),
      description: asString(item.description),
      priceRange: asString(item.priceRange),
      bestFor: asString(item.bestFor) || asString(item.idealFor),
    })),
    relatedSlugs: service?.relatedSlugs || [],
    subServices:
      service?.subServices.map((item) => ({
        title: item.title,
        slug: item.slug,
        description: item.description || "",
      })) || [],
    faqs:
      service?.faqs.map((item) => ({
        question: item.question,
        answer: item.answer,
      })) || [],
    status: service?.status || "PUBLISHED",
    displayOrder: service?.displayOrder?.toString() || "0",
    metaTitle: service?.metaTitle || "",
    metaDescription: service?.metaDescription || "",
    ogTitle: service?.ogTitle || "",
    ogImage: service?.ogImage || "",
    customSchema: service?.customSchema || "",
  });

  const endpoint = useMemo(
    () => (isNew ? "/api/admin/services" : `/api/admin/services/${service?.id}`),
    [isNew, service?.id],
  );
  const previewHref = !isNew && service ? buildAdminPreviewHref("services", service.id) : null;

  function updateField<K extends keyof typeof form>(field: K, value: (typeof form)[K]) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  function updateListItem<K extends keyof typeof form>(
    field: K,
    index: number,
    value: RepeatableField,
  ) {
    const currentItems = form[field];

    if (!Array.isArray(currentItems)) {
      return;
    }

    const nextItems = [...currentItems];
    nextItems[index] = value;
    updateField(field, nextItems as (typeof form)[K]);
  }

  function removeListItem<K extends keyof typeof form>(field: K, index: number) {
    const currentItems = form[field];

    if (!Array.isArray(currentItems)) {
      return;
    }

    updateField(
      field,
      currentItems.filter((_, itemIndex) => itemIndex !== index) as (typeof form)[K],
    );
  }

  async function save(status: "DRAFT" | "PUBLISHED") {
    if (!form.title.trim() || !form.slug.trim()) {
      toast("Title and slug are required.");
      return;
    }

    setIsSaving(true);

    try {
      const payload = {
        ...form,
        icon: form.icon || null,
        categoryLabel: form.categoryLabel || null,
        shortDescription: form.shortDescription || null,
        answerCapsule: form.answerCapsule || null,
        description: form.description || null,
        contentHeading: form.contentHeading || null,
        whatIsTitle: form.whatIsTitle || null,
        whatIsContent: form.whatIsContent || null,
        marketStat: form.marketStat || null,
        projectsCount: form.projectsCount ? Number(form.projectsCount) : null,
        heroStats: form.heroStats,
        painPoints: form.painPoints,
        capabilities: form.capabilities,
        whyChooseUs: form.whyChooseUs.map((item) => ({
          ...item,
          stat: item.stat || null,
        })),
        engagementModels: form.engagementModels.map((item) => ({
          ...item,
          priceRange: item.priceRange || null,
          bestFor: item.bestFor || null,
        })),
        displayOrder: Number(form.displayOrder || 0),
        metaTitle: form.metaTitle || null,
        metaDescription: form.metaDescription || null,
        ogTitle: form.ogTitle || null,
        ogImage: form.ogImage || null,
        customSchema: form.customSchema || null,
        status,
      };

      const saved = await saveCollectionItem<{ id: string }>(
        endpoint,
        isNew ? "POST" : "PUT",
        payload,
      );

      toast(status === "PUBLISHED" ? "Service updated." : "Draft saved.");

      if (isNew) {
        router.push(`/admin/services/${saved.id}`);
      } else {
        router.refresh();
      }
    } catch (error) {
      toast(error instanceof Error ? error.message : "Unable to save service.");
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

      <Tabs defaultValue="content" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3 border border-[var(--admin-border-subtle)] bg-[var(--admin-bg-card)] p-1">
          <TabsTrigger value="content">Content</TabsTrigger>
          <TabsTrigger value="seo">SEO</TabsTrigger>
          <TabsTrigger value="layout">Page Layout</TabsTrigger>
        </TabsList>

        <TabsContent value="content" className="space-y-6">
          <div className="grid gap-6 xl:grid-cols-[minmax(0,1.7fr)_minmax(320px,0.95fr)]">
            <div className="space-y-6">
              <EditorSection
                title="Service Overview"
                description="Core messaging, naming, and key above-the-fold content."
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
                        className="h-11 border-[var(--admin-border)] bg-[var(--admin-bg)] text-[var(--admin-text)]"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-xs text-[var(--admin-text-secondary)]">
                        Slug
                      </Label>
                      <Input
                        value={form.slug}
                        onChange={(event) => updateField("slug", event.target.value)}
                        className="h-11 border-[var(--admin-border)] bg-[var(--admin-bg)] text-[var(--admin-text)]"
                      />
                    </div>
                  </div>

                  <div className="grid gap-5 lg:grid-cols-3">
                    <div className="space-y-2">
                      <Label className="text-xs text-[var(--admin-text-secondary)]">
                        Icon Name
                      </Label>
                      <Input
                        value={form.icon}
                        onChange={(event) => updateField("icon", event.target.value)}
                        className="border-[var(--admin-border)] bg-[var(--admin-bg)] text-[var(--admin-text)]"
                        placeholder="Blocks"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-xs text-[var(--admin-text-secondary)]">
                        Category Label
                      </Label>
                      <Input
                        value={form.categoryLabel}
                        onChange={(event) =>
                          updateField("categoryLabel", event.target.value)
                        }
                        className="border-[var(--admin-border)] bg-[var(--admin-bg)] text-[var(--admin-text)]"
                        placeholder="Development Services"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-xs text-[var(--admin-text-secondary)]">
                        Projects Count
                      </Label>
                      <Input
                        value={form.projectsCount}
                        onChange={(event) => updateField("projectsCount", event.target.value)}
                        className="border-[var(--admin-border)] bg-[var(--admin-bg)] text-[var(--admin-text)]"
                        placeholder="32"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label className="text-xs text-[var(--admin-text-secondary)]">
                      Short Description
                    </Label>
                    <Textarea
                      value={form.shortDescription}
                      rows={4}
                      onChange={(event) => updateField("shortDescription", event.target.value)}
                      className="resize-none border-[var(--admin-border)] bg-[var(--admin-bg)] text-[var(--admin-text)]"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label className="text-xs text-[var(--admin-text-secondary)]">
                      Answer Capsule (50-60 words for AI SEO)
                    </Label>
                    <Textarea
                      value={form.answerCapsule}
                      rows={4}
                      onChange={(event) => updateField("answerCapsule", event.target.value)}
                      className="resize-none border-[var(--admin-border)] bg-[var(--admin-bg)] text-[var(--admin-text)]"
                    />
                  </div>

                  <div className="grid gap-5 lg:grid-cols-2">
                    <div className="space-y-2">
                      <Label className="text-xs text-[var(--admin-text-secondary)]">
                        Content Heading
                      </Label>
                      <Input
                        value={form.contentHeading}
                        onChange={(event) =>
                          updateField("contentHeading", event.target.value)
                        }
                        className="border-[var(--admin-border)] bg-[var(--admin-bg)] text-[var(--admin-text)]"
                        placeholder="What We Deliver"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-xs text-[var(--admin-text-secondary)]">
                        Market Statistic
                      </Label>
                      <Input
                        value={form.marketStat}
                        onChange={(event) => updateField("marketStat", event.target.value)}
                        className="border-[var(--admin-border)] bg-[var(--admin-bg)] text-[var(--admin-text)]"
                        placeholder="85% faster rollout with reusable contracts"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label className="text-xs text-[var(--admin-text-secondary)]">
                      What Is Section Heading
                    </Label>
                    <Input
                      value={form.whatIsTitle}
                      onChange={(event) => updateField("whatIsTitle", event.target.value)}
                      className="border-[var(--admin-border)] bg-[var(--admin-bg)] text-[var(--admin-text)]"
                      placeholder="What Is Blockchain Development?"
                    />
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <Label className="text-xs text-[var(--admin-text-secondary)]">
                        Hero Stats
                      </Label>
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() =>
                          updateField("heroStats", [
                            ...form.heroStats,
                            { label: "", value: "" },
                          ])
                        }
                      >
                        <Plus className="mr-2 h-4 w-4" />
                        Add Item
                      </Button>
                    </div>
                    <div className="space-y-3">
                      {form.heroStats.map((item, index) => (
                        <RepeatableCard
                          key={`hero-stat-${index}`}
                          onRemove={() => removeListItem("heroStats", index)}
                        >
                          <div className="grid gap-3 lg:grid-cols-2">
                            <Input
                              value={item.label}
                              onChange={(event) =>
                                updateListItem("heroStats", index, {
                                  ...item,
                                  label: event.target.value,
                                })
                              }
                              className="border-[var(--admin-border)] bg-transparent text-[var(--admin-text)]"
                              placeholder="Label"
                            />
                            <Input
                              value={item.value}
                              onChange={(event) =>
                                updateListItem("heroStats", index, {
                                  ...item,
                                  value: event.target.value,
                                })
                              }
                              className="border-[var(--admin-border)] bg-transparent text-[var(--admin-text)]"
                              placeholder="Value"
                            />
                          </div>
                        </RepeatableCard>
                      ))}
                    </div>
                  </div>
                </div>
              </EditorSection>

              <EditorSection
                title="Service Description"
                description="Primary page body and supporting narrative."
              >
                <RichTextEditor
                  value={form.description}
                  onChange={(value) => updateField("description", value)}
                  placeholder="Explain the service, scope, and outcomes."
                />
              </EditorSection>

              <EditorSection
                title="What Is Section"
                description="Use this to define the service in a concise, educational way."
              >
                <div className="space-y-2">
                  <Label className="text-xs text-[var(--admin-text-secondary)]">
                    What Is Content
                  </Label>
                  <RichTextEditor
                    value={form.whatIsContent}
                    onChange={(value) => updateField("whatIsContent", value)}
                    placeholder="Explain what this service is, who it is for, and why it matters."
                  />
                </div>
              </EditorSection>

              <EditorSection
                title="Capabilities & Audience"
                description="Service proof points, fit, and value messaging."
              >
                <div className="space-y-5">
                  <div className="space-y-2">
                    <Label className="text-xs text-[var(--admin-text-secondary)]">
                      Key Capabilities
                    </Label>
                    <TagInput
                      value={form.keyCapabilities}
                      onChange={(value) => updateField("keyCapabilities", value)}
                      placeholder="Smart Contracts, Tokenomics, Audits"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label className="text-xs text-[var(--admin-text-secondary)]">
                      Target Audiences
                    </Label>
                    <TagInput
                      value={form.targetAudiences}
                      onChange={(value) => updateField("targetAudiences", value)}
                      placeholder="Startups, Enterprises, Web3 founders"
                    />
                  </div>

                  <div className="grid gap-5 lg:grid-cols-2">
                    <div className="space-y-2">
                      <Label className="text-xs text-[var(--admin-text-secondary)]">
                        Certifications
                      </Label>
                      <TagInput
                        value={form.certifications}
                        onChange={(value) => updateField("certifications", value)}
                        placeholder="ISO 27001, SOC 2 workflows"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-xs text-[var(--admin-text-secondary)]">
                        Partnerships
                      </Label>
                      <TagInput
                        value={form.partnerships}
                        onChange={(value) => updateField("partnerships", value)}
                        placeholder="AWS, Polygon, Chainlink"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label className="text-xs text-[var(--admin-text-secondary)]">
                      Related Service Slugs
                    </Label>
                    <TagInput
                      value={form.relatedSlugs}
                      onChange={(value) => updateField("relatedSlugs", value)}
                      placeholder="web3-marketing, seo"
                    />
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <Label className="text-xs text-[var(--admin-text-secondary)]">
                        Pain Points
                      </Label>
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() =>
                          updateField("painPoints", [
                            ...form.painPoints,
                            { title: "", description: "" },
                          ])
                        }
                      >
                        <Plus className="mr-2 h-4 w-4" />
                        Add Item
                      </Button>
                    </div>
                    <div className="space-y-3">
                      {form.painPoints.map((item, index) => (
                        <RepeatableCard
                          key={`pain-point-${index}`}
                          onRemove={() => removeListItem("painPoints", index)}
                        >
                          <Input
                            value={item.title}
                            onChange={(event) =>
                              updateListItem("painPoints", index, {
                                ...item,
                                title: event.target.value,
                              })
                            }
                            className="border-[var(--admin-border)] bg-transparent text-[var(--admin-text)]"
                            placeholder="Pain point title"
                          />
                          <Textarea
                            value={item.description}
                            rows={3}
                            onChange={(event) =>
                              updateListItem("painPoints", index, {
                                ...item,
                                description: event.target.value,
                              })
                            }
                            className="border-[var(--admin-border)] bg-transparent text-[var(--admin-text)]"
                            placeholder="Describe the customer challenge"
                          />
                        </RepeatableCard>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <Label className="text-xs text-[var(--admin-text-secondary)]">
                        Why Choose Us
                      </Label>
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() =>
                          updateField("whyChooseUs", [
                            ...form.whyChooseUs,
                            { title: "", description: "", stat: "" },
                          ])
                        }
                      >
                        <Plus className="mr-2 h-4 w-4" />
                        Add Item
                      </Button>
                    </div>
                    <div className="space-y-3">
                      {form.whyChooseUs.map((item, index) => (
                        <RepeatableCard
                          key={`why-us-${index}`}
                          onRemove={() => removeListItem("whyChooseUs", index)}
                        >
                          <Input
                            value={item.title}
                            onChange={(event) =>
                              updateListItem("whyChooseUs", index, {
                                ...item,
                                title: event.target.value,
                              })
                            }
                            className="border-[var(--admin-border)] bg-transparent text-[var(--admin-text)]"
                            placeholder="Reason title"
                          />
                          <Textarea
                            value={item.description}
                            rows={3}
                            onChange={(event) =>
                              updateListItem("whyChooseUs", index, {
                                ...item,
                                description: event.target.value,
                              })
                            }
                            className="border-[var(--admin-border)] bg-transparent text-[var(--admin-text)]"
                            placeholder="Describe why AlphaGate stands out"
                          />
                          <Input
                            value={item.stat}
                            onChange={(event) =>
                              updateListItem("whyChooseUs", index, {
                                ...item,
                                stat: event.target.value,
                              })
                            }
                            className="border-[var(--admin-border)] bg-transparent text-[var(--admin-text)]"
                            placeholder="Optional stat"
                          />
                        </RepeatableCard>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <Label className="text-xs text-[var(--admin-text-secondary)]">
                        Detailed Capabilities
                      </Label>
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() =>
                          updateField("capabilities", [
                            ...form.capabilities,
                            { title: "", description: "" },
                          ])
                        }
                      >
                        <Plus className="mr-2 h-4 w-4" />
                        Add Capability
                      </Button>
                    </div>
                    <div className="space-y-3">
                      {form.capabilities.map((item, index) => (
                        <RepeatableCard
                          key={`capability-${index}`}
                          onRemove={() => removeListItem("capabilities", index)}
                        >
                          <Input
                            value={item.title}
                            onChange={(event) =>
                              updateListItem("capabilities", index, {
                                ...item,
                                title: event.target.value,
                              })
                            }
                            className="border-[var(--admin-border)] bg-transparent text-[var(--admin-text)]"
                            placeholder="Capability title"
                          />
                          <Textarea
                            value={item.description}
                            rows={3}
                            onChange={(event) =>
                              updateListItem("capabilities", index, {
                                ...item,
                                description: event.target.value,
                              })
                            }
                            className="border-[var(--admin-border)] bg-transparent text-[var(--admin-text)]"
                            placeholder="Explain what this capability covers"
                          />
                        </RepeatableCard>
                      ))}
                    </div>
                  </div>
                </div>
              </EditorSection>

              <EditorSection
                title="Delivery Structure"
                description="Tech stack groups, engagement models, sub-services, and FAQs."
              >
                <div className="space-y-6">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <Label className="text-xs text-[var(--admin-text-secondary)]">
                        Tech Stack Groups
                      </Label>
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() =>
                          updateField("techStack", [
                            ...form.techStack,
                            { category: "", items: [] },
                          ])
                        }
                      >
                        <Plus className="mr-2 h-4 w-4" />
                        Add Group
                      </Button>
                    </div>
                    <div className="space-y-3">
                      {form.techStack.map((group, index) => (
                        <RepeatableCard
                          key={`tech-${index}`}
                          onRemove={() => removeListItem("techStack", index)}
                        >
                          <Input
                            value={group.category}
                            onChange={(event) =>
                              updateListItem("techStack", index, {
                                ...group,
                                category: event.target.value,
                              })
                            }
                            className="border-[var(--admin-border)] bg-transparent text-[var(--admin-text)]"
                            placeholder="Frontend"
                          />
                          <TagInput
                            value={group.items}
                            onChange={(value) =>
                              updateListItem("techStack", index, {
                                ...group,
                                items: value,
                              })
                            }
                            placeholder="Next.js, TypeScript"
                          />
                        </RepeatableCard>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <Label className="text-xs text-[var(--admin-text-secondary)]">
                        Engagement Models
                      </Label>
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() =>
                          updateField("engagementModels", [
                            ...form.engagementModels,
                            {
                              name: "",
                              description: "",
                              priceRange: "",
                              bestFor: "",
                            },
                          ])
                        }
                      >
                        <Plus className="mr-2 h-4 w-4" />
                        Add Item
                      </Button>
                    </div>
                    <div className="space-y-3">
                      {form.engagementModels.map((item, index) => (
                        <RepeatableCard
                          key={`engagement-model-${index}`}
                          onRemove={() => removeListItem("engagementModels", index)}
                        >
                          <div className="grid gap-3 lg:grid-cols-2">
                            <Input
                              value={item.name}
                              onChange={(event) =>
                                updateListItem("engagementModels", index, {
                                  ...item,
                                  name: event.target.value,
                                })
                              }
                              className="border-[var(--admin-border)] bg-transparent text-[var(--admin-text)]"
                              placeholder="Model name"
                            />
                            <Input
                              value={item.priceRange}
                              onChange={(event) =>
                                updateListItem("engagementModels", index, {
                                  ...item,
                                  priceRange: event.target.value,
                                })
                              }
                              className="border-[var(--admin-border)] bg-transparent text-[var(--admin-text)]"
                              placeholder="Price range"
                            />
                          </div>
                          <Textarea
                            value={item.description}
                            rows={3}
                            onChange={(event) =>
                              updateListItem("engagementModels", index, {
                                ...item,
                                description: event.target.value,
                              })
                            }
                            className="border-[var(--admin-border)] bg-transparent text-[var(--admin-text)]"
                            placeholder="Describe how this engagement works"
                          />
                          <Input
                            value={item.bestFor}
                            onChange={(event) =>
                              updateListItem("engagementModels", index, {
                                ...item,
                                bestFor: event.target.value,
                              })
                            }
                            className="border-[var(--admin-border)] bg-transparent text-[var(--admin-text)]"
                            placeholder="Best for"
                          />
                        </RepeatableCard>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <Label className="text-xs text-[var(--admin-text-secondary)]">
                        Sub-services
                      </Label>
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() =>
                          updateField("subServices", [
                            ...form.subServices,
                            { title: "", slug: "", description: "" },
                          ])
                        }
                      >
                        <Plus className="mr-2 h-4 w-4" />
                        Add Sub-service
                      </Button>
                    </div>
                    <div className="space-y-3">
                      {form.subServices.map((item, index) => (
                        <RepeatableCard
                          key={`subservice-${index}`}
                          onRemove={() => removeListItem("subServices", index)}
                        >
                          <div className="grid gap-3 lg:grid-cols-2">
                            <Input
                              value={item.title}
                              onChange={(event) =>
                                updateListItem("subServices", index, {
                                  ...item,
                                  title: event.target.value,
                                })
                              }
                              className="border-[var(--admin-border)] bg-transparent text-[var(--admin-text)]"
                              placeholder="Sub-service title"
                            />
                            <Input
                              value={item.slug}
                              onChange={(event) =>
                                updateListItem("subServices", index, {
                                  ...item,
                                  slug: event.target.value,
                                })
                              }
                              className="border-[var(--admin-border)] bg-transparent text-[var(--admin-text)]"
                              placeholder="sub-service-slug"
                            />
                          </div>
                          <Textarea
                            value={item.description}
                            rows={3}
                            onChange={(event) =>
                              updateListItem("subServices", index, {
                                ...item,
                                description: event.target.value,
                              })
                            }
                            className="border-[var(--admin-border)] bg-transparent text-[var(--admin-text)]"
                            placeholder="Short explanation for this sub-service"
                          />
                        </RepeatableCard>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <Label className="text-xs text-[var(--admin-text-secondary)]">
                        FAQs
                      </Label>
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() =>
                          updateField("faqs", [...form.faqs, { question: "", answer: "" }])
                        }
                      >
                        <Plus className="mr-2 h-4 w-4" />
                        Add FAQ
                      </Button>
                    </div>
                    <div className="space-y-3">
                      {form.faqs.map((item, index) => (
                        <RepeatableCard
                          key={`faq-${index}`}
                          onRemove={() => removeListItem("faqs", index)}
                        >
                          <Input
                            value={item.question}
                            onChange={(event) =>
                              updateListItem("faqs", index, {
                                ...item,
                                question: event.target.value,
                              })
                            }
                            className="border-[var(--admin-border)] bg-transparent text-[var(--admin-text)]"
                            placeholder="Question"
                          />
                          <Textarea
                            value={item.answer}
                            rows={4}
                            onChange={(event) =>
                              updateListItem("faqs", index, {
                                ...item,
                                answer: event.target.value,
                              })
                            }
                            className="border-[var(--admin-border)] bg-transparent text-[var(--admin-text)]"
                            placeholder="Answer"
                          />
                        </RepeatableCard>
                      ))}
                    </div>
                  </div>
                </div>
              </EditorSection>
            </div>

            <div className="space-y-6">
              <EditorSection
                title="Publishing"
                description="Status, order, and public display controls."
              >
                <div className="space-y-5">
                  <div className="space-y-2">
                    <Label className="text-xs text-[var(--admin-text-secondary)]">
                      Status
                    </Label>
                    <Select
                      value={form.status}
                      onValueChange={(value) =>
                        updateField(
                          "status",
                          value as "DRAFT" | "PUBLISHED" | "ARCHIVED",
                        )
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
                      Display Order
                    </Label>
                    <Input
                      value={form.displayOrder}
                      onChange={(event) => updateField("displayOrder", event.target.value)}
                      className="border-[var(--admin-border)] bg-[var(--admin-bg)] text-[var(--admin-text)]"
                    />
                  </div>
                </div>
              </EditorSection>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="seo" className="space-y-6">
          <div className="grid gap-6 xl:grid-cols-[minmax(0,1.7fr)_minmax(320px,0.95fr)]">
            <div className="space-y-6">
              <EditorSection
                title="SEO"
                description="Search result and social preview tuning."
              >
                <SeoPanel
                  metaTitle={form.metaTitle}
                  metaDescription={form.metaDescription}
                  ogTitle={form.ogTitle}
                  slug={`services/${form.slug}`}
                  onChange={(field, value) => updateField(field, value)}
                />
              </EditorSection>
            </div>

            <div className="space-y-6">
              <EditorSection
                title="Images & Schema"
                description="OG preview and custom structured data."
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
                      onChange={(event) => updateField("customSchema", event.target.value)}
                      className="border-[var(--admin-border)] bg-[var(--admin-bg)] font-mono text-[var(--admin-text)]"
                      placeholder='{"@context":"https://schema.org"}'
                    />
                  </div>
                </div>
              </EditorSection>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="layout">
          {service ? (
            <SectionVisibilityPanel
              pageType="SERVICE"
              pageSlug={service.slug}
              initialVisibility={visibility}
            />
          ) : (
            <EditorSection
              title="Page Layout"
              description="Save the service once to manage live page section visibility."
            >
              <p className="text-sm text-[var(--admin-text-secondary)]">
                Section visibility is available after the service has a saved slug.
              </p>
            </EditorSection>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}
