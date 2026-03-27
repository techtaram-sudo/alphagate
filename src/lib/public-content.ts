import type { Prisma } from "@prisma/client";

import { stripHtml } from "@/lib/site";
import { serviceTitleFromSlug } from "@/lib/utils";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function asString(value: unknown) {
  return typeof value === "string" ? value : "";
}

export function parseJsonArray<T>(
  value: Prisma.JsonValue | null | undefined,
  mapper: (item: Record<string, unknown>) => T,
): T[] {
  if (!Array.isArray(value)) {
    return [];
  }

  return value.reduce<T[]>((accumulator, item) => {
    if (isRecord(item)) {
      accumulator.push(mapper(item));
    }

    return accumulator;
  }, []);
}

export function parseServiceTechStack(value: Prisma.JsonValue | null | undefined) {
  return parseJsonArray(value, (item) => ({
    category: asString(item.category),
    items: Array.isArray(item.items) ? item.items.map(asString).filter(Boolean) : [],
  }));
}

export function parseSimpleCards(value: Prisma.JsonValue | null | undefined) {
  return parseJsonArray(value, (item) => ({
    title: asString(item.title),
    description: asString(item.description),
  }));
}

export function parseHeroStats(value: Prisma.JsonValue | null | undefined) {
  return parseJsonArray(value, (item) => ({
    label: asString(item.label),
    value: asString(item.value),
  }));
}

export function parseWhyChooseUs(value: Prisma.JsonValue | null | undefined) {
  return parseJsonArray(value, (item) => ({
    title: asString(item.title),
    description: asString(item.description),
    stat: asString(item.stat),
  }));
}

export function parseEngagementModels(value: Prisma.JsonValue | null | undefined) {
  return parseJsonArray(value, (item) => ({
    name: asString(item.name) || asString(item.title),
    description: asString(item.description),
    priceRange: asString(item.priceRange),
    bestFor: asString(item.bestFor) || asString(item.idealFor),
  }));
}

export function fallbackServiceFaqs(slug: string) {
  const title = serviceTitleFromSlug(slug);

  return [
    {
      question: `How does AlphaGate approach ${title.toLowerCase()} delivery?`,
      answer:
        "We begin with scope clarity, align on milestones, and deliver in release-ready phases so the work stays practical and measurable.",
    },
    {
      question: `Can AlphaGate support strategy as well as execution for ${title.toLowerCase()}?`,
      answer:
        "Yes. We regularly combine discovery, architecture, execution, QA, and post-launch optimization in one engagement model.",
    },
    {
      question: "How quickly can a project begin?",
      answer:
        "Most engagements begin with a focused discovery call and a short scoping window, followed by a clear delivery plan and next-step timeline.",
    },
  ];
}

export function readingTimeFromHtml(content: string | null | undefined) {
  const text = stripHtml(content);
  if (!text) {
    return 1;
  }

  const words = text.split(/\s+/).length;
  return Math.max(1, Math.ceil(words / 220));
}
