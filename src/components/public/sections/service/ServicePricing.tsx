"use client";

import { Star } from "lucide-react";

import AnimatedContent from "@/components/AnimatedContent";
import { ServiceSectionHeading } from "@/components/public/sections/service/ServiceMotion";
import { Button } from "@/components/public/ui/Button";
import { cn } from "@/lib/utils";

export function ServicePricing({
  engagementModels,
  serviceTitle,
}: {
  engagementModels: Array<{
    name: string;
    description: string;
    priceRange?: string;
    bestFor?: string;
  }>;
  serviceTitle: string;
}) {
  const highlightIndex = engagementModels.length > 1 ? 1 : 0;

  return (
    <section className="bg-white text-[var(--color-neutral-900)]">
      <div className="container-shell py-20 md:py-28">
        <ServiceSectionHeading
          label="Investment Tiers"
          title={`How Much Does ${serviceTitle} Cost?`}
          description="Transparent engagement models designed to match delivery complexity, risk, and long-term support requirements."
          align="center"
        />

        <div className={cn("mx-auto mt-14 grid max-w-6xl gap-8", engagementModels.length === 2 ? "md:grid-cols-2" : "md:grid-cols-3")}>
          {engagementModels.map((model, index) => {
            const highlighted = index === highlightIndex;

            return (
              <AnimatedContent
                key={model.name}
                distance={24}
                duration={0.8}
                threshold={0.15}
                delay={index * 0.12}
              >
                <div
                  className={cn(
                    "relative rounded-[32px] p-10",
                    highlighted
                      ? "overflow-hidden bg-[var(--color-neutral-900)] text-white"
                      : "border border-[var(--color-neutral-200)] bg-[var(--color-neutral-50)]",
                  )}
                >
                  {highlighted ? (
                    <span className="absolute right-6 top-6 inline-flex items-center gap-1 rounded-full bg-[var(--color-primary-600)] px-3 py-1 text-[10px] font-black uppercase tracking-[0.16em] text-white">
                      <Star className="h-3 w-3 fill-current" />
                      Popular
                    </span>
                  ) : null}

                  <span className={cn("text-sm font-semibold uppercase tracking-[0.14em]", highlighted ? "text-[var(--color-neutral-400)]" : "text-[var(--color-neutral-400)]")}>
                    {index === 0 ? "Kickstart" : highlighted ? "Scale" : "Extended"}
                  </span>
                  <h3 className={cn("mt-3 text-[28px] font-bold font-display leading-[1.15] tracking-[-0.02em]", highlighted ? "text-white" : "text-[var(--color-neutral-900)]")}>
                    {model.name}
                  </h3>
                  <p className={cn("mt-4 text-base font-body font-normal leading-[1.75]", highlighted ? "text-[var(--color-neutral-300)]" : "text-[var(--color-neutral-600)]")}>
                    {model.description}
                  </p>

                  <div className={cn("mt-8 text-4xl font-black font-display tracking-[-0.04em]", highlighted ? "text-white" : "text-[var(--color-neutral-900)]")}>
                    {model.priceRange || "Custom Quote"}
                  </div>

                  <div className="mt-8 space-y-4">
                    {[
                      model.bestFor || "Scoped delivery matched to project complexity",
                      "Architecture and implementation planning",
                      "Delivery support and launch readiness",
                      "Clear ownership throughout execution",
                    ].map((line) => (
                      <div key={line} className="flex items-center gap-3">
                        <span className={cn("inline-flex h-5 w-5 items-center justify-center rounded-full text-xs", highlighted ? "bg-[var(--color-primary-600)] text-white" : "bg-white text-[var(--color-primary-600)]")}>
                          •
                        </span>
                        <span className={cn("text-sm font-body font-normal leading-[1.6]", highlighted ? "text-[var(--color-neutral-300)]" : "text-[var(--color-neutral-600)]")}>
                          {line}
                        </span>
                      </div>
                    ))}
                  </div>

                  <Button
                    href="/contact"
                    fullWidth
                    className={cn(
                      "mt-10 rounded-xl py-4 font-display font-bold",
                      highlighted
                        ? "bg-[var(--color-primary-600)] text-white hover:bg-[var(--color-primary-700)]"
                        : "border-2 border-[var(--color-neutral-900)] bg-transparent text-[var(--color-neutral-900)] hover:bg-[var(--color-neutral-900)] hover:text-white",
                    )}
                  >
                    {highlighted ? "Discuss Complexity" : "Select Tier"}
                  </Button>
                </div>
              </AnimatedContent>
            );
          })}
        </div>
      </div>
    </section>
  );
}
