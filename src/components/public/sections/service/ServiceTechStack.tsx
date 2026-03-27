"use client";

import { Check } from "lucide-react";

import AnimatedContent from "@/components/AnimatedContent";
import { ServiceSectionHeading } from "@/components/public/sections/service/ServiceMotion";

export function ServiceTechStack({
  techStack,
}: {
  techStack: Array<{ category: string; items: string[] }>;
}) {
  return (
    <section className="bg-[var(--color-neutral-50)] text-[var(--color-neutral-900)]">
      <div className="container-shell py-20 md:py-28">
        <ServiceSectionHeading
          label="Technology Stack"
          title="Technologies We Use"
          description="The stack is selected around system fit, maintainability, and delivery speed rather than trend-driven tooling."
          align="center"
        />

        <div className="mt-14 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {techStack.map((group, index) => (
            <AnimatedContent
              key={group.category}
              distance={22}
              duration={0.75}
              threshold={0.15}
              delay={index * 0.08}
            >
              <div className="rounded-[30px] bg-white p-10 shadow-[0_18px_42px_rgba(15,23,42,0.06)]">
                <h3 className="text-xl font-bold font-display text-[var(--color-neutral-900)]">
                  {group.category}
                </h3>
                <ul className="mt-8 space-y-4">
                  {group.items.map((item) => (
                    <li
                      key={`${group.category}-${item}`}
                      className="flex items-center justify-between gap-4 text-lg font-bold font-display text-[var(--color-neutral-900)]"
                    >
                      <span>{item}</span>
                      <Check className="h-4 w-4 text-[var(--color-primary-400)] opacity-40" />
                    </li>
                  ))}
                </ul>
              </div>
            </AnimatedContent>
          ))}
        </div>
      </div>
    </section>
  );
}
