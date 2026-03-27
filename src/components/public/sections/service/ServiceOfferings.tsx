"use client";

import { ArrowRight, Blocks, CheckCircle2 } from "lucide-react";
import { useMemo, useState } from "react";

import AnimatedContent from "@/components/AnimatedContent";
import { MotionArrowLink, ServiceSectionHeading } from "@/components/public/sections/service/ServiceMotion";
import { cn } from "@/lib/utils";

export function ServiceOfferings({
  title,
  keyCapabilities,
  capabilities,
  subServices,
}: {
  title: string;
  keyCapabilities: string[];
  capabilities: Array<{ title: string; description: string }>;
  subServices: Array<{ title: string; description: string }>;
}) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const selectedService = subServices[selectedIndex];
  const features = useMemo(() => {
    if (keyCapabilities.length > 0) {
      return keyCapabilities.slice(0, 3);
    }

    return [
      `Scoping matched to ${title.toLowerCase()} outcomes`,
      "Clear ownership across execution and reporting",
      "Launch-ready delivery with fewer handoff gaps",
    ];
  }, [keyCapabilities, title]);

  return (
    <section className="bg-[var(--color-neutral-950)] text-white">
      <div className="container-shell py-20 md:py-28">
        <ServiceSectionHeading
          label="Solutions"
          title={`Our ${title} Services`}
          description="The service stack is broken into clear execution lanes, so you can start with the right scope and expand only when the system is ready."
          dark
        />

        {subServices.length > 0 ? (
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            <AnimatedContent distance={24} duration={0.8} threshold={0.15} className="md:col-span-2">
              <div className="group relative flex h-full min-h-[380px] flex-col justify-between overflow-hidden rounded-[32px] border border-white/10 bg-[linear-gradient(160deg,rgba(12,20,82,0.92),rgba(7,13,31,1))] p-10 shadow-[0_24px_60px_rgba(0,0,0,0.38)]">
                <div className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-[rgba(51,102,255,0.12)] blur-3xl transition-all duration-700 group-hover:bg-[rgba(51,102,255,0.18)]" />
                <div className="relative z-10">
                  <span className="text-sm font-semibold uppercase tracking-[0.12em] text-[var(--color-accent-400)]">
                    Featured Track
                  </span>
                  <h3 className="mt-4 max-w-xl text-[28px] font-bold font-display leading-[1.1] tracking-[-0.02em] text-white md:text-[34px]">
                    {selectedService.title}
                  </h3>
                  <p className="mt-4 max-w-xl text-base font-body font-normal leading-[1.75] text-[var(--color-neutral-300)] md:text-lg">
                    {selectedService.description}
                  </p>
                </div>

                <div className="relative z-10 mt-8 grid gap-4 md:grid-cols-3">
                  {features.map((feature) => (
                    <div
                      key={feature}
                      className="rounded-[22px] border border-white/8 bg-white/6 p-5 backdrop-blur-md"
                    >
                      <CheckCircle2 className="h-5 w-5 text-[var(--color-accent-400)]" />
                      <p className="mt-3 text-sm font-body font-normal leading-[1.7] text-[var(--color-neutral-300)]">
                        {feature}
                      </p>
                    </div>
                  ))}
                </div>

                <MotionArrowLink href="/contact" dark className="relative z-10 mt-8 font-display font-semibold text-[var(--color-accent-400)]">
                  Get a Quote for This Service
                </MotionArrowLink>
              </div>
            </AnimatedContent>

            <div className="grid gap-6">
              {subServices.map((item, index) => (
                <AnimatedContent
                  key={item.title}
                  distance={20}
                  duration={0.65}
                  threshold={0.15}
                  delay={index * 0.06}
                >
                  <button
                    type="button"
                    onClick={() => setSelectedIndex(index)}
                    className={cn(
                      "group w-full rounded-[28px] border p-8 text-left transition-all duration-300",
                      index === selectedIndex
                        ? "border-[rgba(133,173,255,0.3)] bg-[rgba(17,25,46,0.98)] shadow-[0_18px_44px_rgba(0,0,0,0.3)]"
                        : "border-white/8 bg-[rgba(17,25,46,0.82)] hover:border-[rgba(133,173,255,0.22)] hover:bg-[rgba(17,25,46,0.96)]",
                    )}
                  >
                    <Blocks className="h-8 w-8 text-[var(--color-primary-400)]" />
                    <h3 className="mt-8 text-[22px] font-bold font-display leading-[1.18] tracking-[-0.02em] text-white">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-sm font-body font-normal leading-[1.7] text-[var(--color-neutral-400)]">
                      {item.description}
                    </p>
                    <div className="mt-8 inline-flex items-center gap-2 text-sm font-semibold font-display text-[var(--color-primary-400)]">
                      <span>{index === selectedIndex ? "Currently selected" : "View track"}</span>
                      <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                    </div>
                  </button>
                </AnimatedContent>
              ))}
            </div>
          </div>
        ) : (
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {capabilities.map((item, index) => (
              <AnimatedContent
                key={item.title}
                distance={24}
                duration={0.75}
                threshold={0.15}
                delay={index * 0.08}
              >
                <div
                  className={cn(
                    "group relative overflow-hidden rounded-[30px] border border-white/8 p-8 transition-all duration-300 hover:border-[rgba(133,173,255,0.24)] hover:-translate-y-1",
                    index === 0
                      ? "md:col-span-2 bg-[linear-gradient(160deg,rgba(12,20,82,0.96),rgba(7,13,31,1))]"
                      : "bg-[rgba(17,25,46,0.9)]",
                  )}
                >
                  <div className="pointer-events-none absolute -right-16 -bottom-16 h-48 w-48 rounded-full bg-[rgba(51,102,255,0.08)] blur-3xl" />
                  <div className="relative z-10">
                    <Blocks className="h-10 w-10 text-[var(--color-primary-400)]" />
                    <h3 className="mt-8 text-[24px] font-bold font-display leading-[1.15] tracking-[-0.02em] text-white">
                      {item.title}
                    </h3>
                    <p className="mt-4 max-w-md text-sm font-body font-normal leading-[1.75] text-[var(--color-neutral-400)]">
                      {item.description}
                    </p>
                    <div className="mt-8 inline-flex items-center gap-2 text-sm font-semibold font-display text-[var(--color-primary-400)]">
                      <span>Explore capability</span>
                      <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                    </div>
                  </div>
                </div>
              </AnimatedContent>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
