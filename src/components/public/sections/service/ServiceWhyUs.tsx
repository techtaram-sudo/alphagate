"use client";

import { CheckCircle2 } from "lucide-react";

import AnimatedContent from "@/components/AnimatedContent";
import Magnet from "@/components/Magnet";
import CountUp from "@/components/CountUp";
import { ServiceSectionHeading } from "@/components/public/sections/service/ServiceMotion";
import { Button } from "@/components/public/ui/Button";

export function ServiceWhyUs({
  items,
}: {
  items: Array<{ title: string; description: string; stat?: string }>;
}) {
  const lead = items[0];
  const secondary = items[1];
  const remainder = items.slice(2);

  return (
    <section className="bg-white text-[var(--color-neutral-900)]">
      <div className="container-shell py-20 md:py-28">
        <div className="grid gap-16 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-center">
          <div>
            <ServiceSectionHeading
              label="The Advantage"
              title="Architectural Clarity In Every Engagement"
              description="We keep strategy, decision-making, and execution close together so progress stays visible and technical outcomes stay aligned with the original objective."
            />

            <div className="mt-10 space-y-8">
              {items.slice(0, 3).map((item, index) => (
                <AnimatedContent
                  key={item.title}
                  distance={20}
                  duration={0.7}
                  threshold={0.15}
                  delay={index * 0.08}
                >
                  <div className="flex gap-5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--color-primary-50)] text-[var(--color-primary-600)]">
                      <CheckCircle2 className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-[17px] font-semibold font-display leading-[1.3] tracking-[-0.005em] text-[var(--color-neutral-900)] md:text-[19px]">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-base font-body font-normal leading-[1.75] text-[var(--color-neutral-600)] md:text-lg">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </AnimatedContent>
              ))}
            </div>
          </div>

          <AnimatedContent distance={26} duration={0.8} threshold={0.15}>
            <div className="relative overflow-hidden rounded-[34px] border border-[var(--color-neutral-200)] bg-[linear-gradient(160deg,rgba(12,20,82,0.96),rgba(17,25,46,1))] p-10 text-white shadow-[0_30px_70px_rgba(15,23,42,0.16)]">
              <div className="pointer-events-none absolute inset-0 [background-image:linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] [background-size:56px_56px] opacity-35" />
              <div className="pointer-events-none absolute -right-12 -top-12 h-52 w-52 rounded-full bg-[rgba(51,102,255,0.16)] blur-3xl" />

              <div className="relative z-10">
                {lead ? <StatBlock value={lead.stat || "98%"} size="xl" /> : null}
                <h3 className="mt-4 text-[24px] font-bold font-display leading-[1.15] tracking-[-0.02em] text-white md:text-[32px]">
                  {lead?.title || "Execution-minded delivery"}
                </h3>
                <p className="mt-4 max-w-lg text-base font-body font-normal leading-[1.75] text-[var(--color-neutral-300)] md:text-lg">
                  {lead?.description ||
                    "You get delivery plans that are built to ship, not just to look complete in a kickoff deck."}
                </p>

                {secondary ? (
                  <div className="mt-10 rounded-[26px] border border-white/10 bg-white/6 p-6 backdrop-blur-md">
                    {secondary.stat ? <StatBlock value={secondary.stat} size="lg" className="text-white" /> : null}
                    <h3 className="mt-3 text-[17px] font-semibold font-display leading-[1.3] tracking-[-0.005em] text-white md:text-[19px]">
                      {secondary.title}
                    </h3>
                    <p className="mt-2 text-sm font-body font-normal leading-[1.7] text-[var(--color-neutral-400)]">
                      {secondary.description}
                    </p>
                  </div>
                ) : null}

                {remainder.length > 0 ? (
                  <div className="mt-8 grid gap-4 sm:grid-cols-2">
                    {remainder.map((item) => (
                      <div
                        key={item.title}
                        className="rounded-[24px] border border-white/10 bg-[rgba(255,255,255,0.04)] p-5"
                      >
                        {item.stat ? <StatBlock value={item.stat} size="md" className="text-white" /> : null}
                        <h3 className="mt-3 text-[17px] font-semibold font-display leading-[1.3] tracking-[-0.005em] text-white md:text-[19px]">
                          {item.title}
                        </h3>
                        <p className="mt-2 text-sm font-body font-normal leading-[1.7] text-[var(--color-neutral-400)]">
                          {item.description}
                        </p>
                      </div>
                    ))}
                  </div>
                ) : null}
              </div>
            </div>
          </AnimatedContent>
        </div>

        <div className="mt-10 flex flex-col gap-5 rounded-[28px] border border-[var(--color-primary-100)] bg-[var(--color-primary-50)] px-8 py-5 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="font-display text-lg font-semibold text-[var(--color-primary-900)]">
              Convinced? Let&apos;s discuss your project.
            </p>
            <p className="mt-0.5 font-body text-sm text-[var(--color-primary-700)]">
              Free 30-minute consultation, no commitment.
            </p>
          </div>
          <Magnet padding={70} magnetStrength={4}>
            <Button
              href="/contact"
              className="rounded-xl bg-[var(--color-primary-600)] px-6 py-3 font-display font-semibold text-white shadow-[0_4px_14px_rgba(26,68,245,0.3)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[var(--color-primary-700)] hover:shadow-[0_6px_20px_rgba(26,68,245,0.4)]"
            >
              Discuss Your Project
            </Button>
          </Magnet>
        </div>
      </div>
    </section>
  );
}

function StatBlock({
  value,
  size = "md",
  className,
}: {
  value: string;
  size?: "md" | "lg" | "xl";
  className?: string;
}) {
  const match = value.match(/-?\d+(?:\.\d+)?/);
  const sizes = {
    md: "text-4xl",
    lg: "text-5xl",
    xl: "text-6xl",
  };

  if (!match) {
    return (
      <span className={`${className ?? ""} block font-display ${sizes[size]} font-black tracking-[-0.06em] text-white`}>
        {value}
      </span>
    );
  }

  const number = Number(match[0]);
  const suffix = value.slice((match.index ?? 0) + match[0].length).trim();

  return (
    <span className={`${className ?? ""} inline-flex items-end gap-1 font-display ${sizes[size]} font-black leading-none tracking-[-0.06em] text-white`}>
      <CountUp to={number} duration={1.8} />
      {suffix ? <span>{suffix}</span> : null}
    </span>
  );
}
