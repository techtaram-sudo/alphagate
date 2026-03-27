"use client";

import { TrendingUp } from "lucide-react";

import AnimatedContent from "@/components/AnimatedContent";
import CountUp from "@/components/CountUp";
import { RichTextRenderer } from "@/components/admin/ui/RichTextRenderer";
import { ServiceSectionHeading } from "@/components/public/sections/service/ServiceMotion";

const fallbackStats = [
  { label: "Delivery Windows", value: "24" },
  { label: "Priority Streams", value: "03" },
  { label: "Launch Readiness", value: "100" },
];

const fallbackAudiences = [
  "Founders validating scope and launch sequencing",
  "Teams reducing delivery ambiguity before build",
  "Operators aligning product, engineering, and rollout",
];

export function ServiceWhatIs({
  title,
  content,
  marketStat,
  targetAudiences = [],
}: {
  title?: string | null;
  content?: string | null;
  marketStat?: string | null;
  targetAudiences?: string[];
}) {
  const { intro, remainder } = splitRichText(content);
  const stats = fallbackStats;
  const audiences = targetAudiences.length > 0 ? targetAudiences : fallbackAudiences;
  const introText =
    intro ||
    "This engagement is designed to remove ambiguity before execution starts, so technical decisions, launch readiness, and delivery scope are shaped as one system instead of separate workstreams.";

  return (
    <section className="relative overflow-hidden bg-white text-[var(--color-neutral-900)]">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-[linear-gradient(180deg,rgba(238,244,255,0.85),rgba(255,255,255,0))]" />

      <div className="container-shell py-20 md:py-28">
        <div className="grid gap-14 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-start">
          <div>
            <ServiceSectionHeading
              label="Definition"
              title={title || "What this service is designed to solve"}
            />

            <AnimatedContent
              distance={24}
              duration={0.8}
              threshold={0.15}
              className="mt-6 max-w-2xl"
            >
              <p className="text-xl font-body font-normal leading-[1.75] text-[var(--color-neutral-600)]">
                {introText}
              </p>
            </AnimatedContent>

            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              {stats.map((item, index) => (
                <AnimatedContent
                  key={item.label}
                  distance={18}
                  duration={0.7}
                  threshold={0.15}
                  delay={index * 0.08}
                >
                  <div className="rounded-[24px] border border-[var(--color-neutral-200)] bg-[var(--color-neutral-50)] px-5 py-6 shadow-[0_10px_24px_rgba(15,23,42,0.04)]">
                    <div className="text-4xl font-black font-display tracking-[-0.05em] text-[var(--color-primary-600)] md:text-5xl">
                      <CountUp to={Number(item.value)} duration={1.7} />
                      {index === 0 ? "h" : index === 1 ? " lanes" : "%"}
                    </div>
                    <h4 className="mt-3 text-[14px] font-semibold font-display uppercase tracking-[0.12em] text-[var(--color-neutral-500)] md:text-[15px]">
                      {item.label}
                    </h4>
                  </div>
                </AnimatedContent>
              ))}
            </div>
          </div>

          <AnimatedContent distance={24} duration={0.8} threshold={0.15}>
            <div className="overflow-hidden rounded-[34px] border border-[var(--color-neutral-200)] bg-[linear-gradient(180deg,rgba(248,250,252,1),rgba(255,255,255,1))] shadow-[0_24px_60px_rgba(15,23,42,0.08)]">
              <div className="border-b border-[var(--color-neutral-200)] px-8 py-7">
                <span className="text-sm font-semibold uppercase tracking-[0.12em] text-[var(--color-accent-500)]">
                  Built For
                </span>
                <div className="mt-5 flex flex-wrap gap-3">
                  {audiences.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-[var(--color-primary-100)] bg-white px-5 py-2.5 text-sm font-medium font-body text-[var(--color-primary-700)] shadow-[0_8px_18px_rgba(15,23,42,0.04)]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <div className="grid gap-0 md:grid-cols-[minmax(0,1fr)_240px]">
                <div className="px-8 py-8">
                  <span className="text-sm font-semibold uppercase tracking-[0.12em] text-[var(--color-neutral-500)]">
                    Delivery Context
                  </span>
                  <p className="mt-4 text-base font-body font-normal leading-[1.75] text-[var(--color-neutral-600)] md:text-lg">
                    Strong outcomes usually come from removing unclear ownership, loose scope boundaries, and launch assumptions before the work gets expensive.
                  </p>
                </div>

                <div className="border-t border-[var(--color-neutral-200)] bg-[var(--color-primary-50)]/70 px-8 py-8 md:border-l md:border-t-0">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-[var(--color-primary-600)] shadow-card">
                    <TrendingUp className="h-5 w-5" />
                  </div>
                  <p className="mt-5 text-sm font-semibold uppercase tracking-[0.12em] text-[var(--color-accent-500)]">
                    Market Signal
                  </p>
                  <p className="mt-4 text-base font-body font-normal leading-[1.75] text-[var(--color-primary-900)]">
                    {marketStat ||
                      "Teams that structure launch, compliance, and technical scope early tend to avoid the highest-cost revisions later in delivery."}
                  </p>
                </div>
              </div>
            </div>
          </AnimatedContent>
        </div>

        {remainder ? (
          <AnimatedContent distance={30} duration={0.8} threshold={0.2} className="mt-12">
            <div className="rounded-[34px] border border-[var(--color-neutral-200)] bg-white shadow-[0_24px_48px_rgba(15,23,42,0.05)]">
              <div className="grid gap-8 p-8 md:grid-cols-2 md:p-10">
                <RichTextRenderer
                  content={remainder.left}
                  className="font-body prose-p:text-base prose-p:font-normal prose-p:leading-[1.75] prose-p:text-[var(--color-neutral-600)] md:prose-p:text-lg"
                />
                <RichTextRenderer
                  content={remainder.right}
                  className="font-body prose-p:text-base prose-p:font-normal prose-p:leading-[1.75] prose-p:text-[var(--color-neutral-600)] md:prose-p:text-lg"
                />
              </div>
            </div>
          </AnimatedContent>
        ) : null}
      </div>
    </section>
  );
}

function splitRichText(content?: string | null) {
  const source = content?.trim() || "";

  if (!source) {
    return {
      intro: "",
      remainder: null as null | { left: string; right: string },
    };
  }

  const paragraphs = [...source.matchAll(/<p>([\s\S]*?)<\/p>/gi)].map((match) => match[1].trim());

  if (paragraphs.length === 0) {
    return {
      intro: source.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim(),
      remainder: null as null | { left: string; right: string },
    };
  }

  const intro = paragraphs[0].replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
  const remainingParagraphs = paragraphs.slice(1);

  if (remainingParagraphs.length === 0) {
    return {
      intro,
      remainder: null as null | { left: string; right: string },
    };
  }

  const midpoint = Math.ceil(remainingParagraphs.length / 2);

  return {
    intro,
    remainder: {
      left: remainingParagraphs
        .slice(0, midpoint)
        .map((paragraph) => `<p>${paragraph}</p>`)
        .join(""),
      right: remainingParagraphs
        .slice(midpoint)
        .map((paragraph) => `<p>${paragraph}</p>`)
        .join(""),
    },
  };
}
