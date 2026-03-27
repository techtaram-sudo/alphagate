"use client";

import { Rocket } from "lucide-react";

import AnimatedContent from "@/components/AnimatedContent";
import { ServiceSectionHeading } from "@/components/public/sections/service/ServiceMotion";

const stepDurations = ["Week 1-2", "Week 2", "Weeks 3-5", "Week 6", "Ongoing"];

export function ServiceProcess({ serviceTitle }: { serviceTitle: string }) {
  const steps = [
    {
      title: "Requirement synthesis",
      description: `We translate ${serviceTitle.toLowerCase()} goals into delivery logic, operational constraints, and success measures.`,
    },
    {
      title: "Structural modeling",
      description:
        "The scope becomes a technical blueprint with milestones, dependencies, ownership, and risk visibility.",
    },
    {
      title: "Secure development",
      description:
        "Execution happens in controlled release lanes so review, iteration, and quality stay tightly aligned.",
    },
    {
      title: "Rigorous validation",
      description:
        "We test the build against real-world pressure points before launch readiness decisions are made.",
    },
    {
      title: "Release and support",
      description:
        "We stabilize the first release and make sure the operating model holds after delivery, not just before it.",
    },
  ];

  return (
    <section className="overflow-hidden bg-[var(--color-neutral-950)] text-white">
      <div className="container-shell py-20 md:py-28">
        <ServiceSectionHeading
          label="Blueprint"
          title="The Delivery Process"
          description="A clear technical sequence that turns requirements into a stable, launch-ready system."
          dark
          align="center"
        />

        <div className="relative mt-16 hidden md:block">
          <div className="pointer-events-none absolute left-0 right-0 top-6 h-px bg-white/10" />
          <div className="grid gap-8 md:grid-cols-5">
            {steps.map((step, index) => (
              <AnimatedContent
                key={step.title}
                distance={24}
                duration={0.7}
                threshold={0.15}
                delay={index * 0.08}
              >
                <div className="relative z-10">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-white/16 bg-[var(--color-neutral-950)]">
                    {index === steps.length - 1 ? (
                      <Rocket className="h-5 w-5 text-[var(--color-primary-400)]" />
                    ) : (
                      <span className="font-display text-sm font-bold text-[var(--color-primary-400)]">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    )}
                  </div>
                  <div className="mt-7">
                    <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-neutral-500)]">
                      {stepDurations[index]}
                    </span>
                    <h3 className="mt-3 text-[17px] font-semibold font-display leading-[1.3] tracking-[-0.005em] text-white md:text-[19px]">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm font-body font-normal leading-[1.7] text-[var(--color-neutral-400)]">
                      {step.description}
                    </p>
                  </div>
                </div>
              </AnimatedContent>
            ))}
          </div>
        </div>

        <div className="mt-12 space-y-6 md:hidden">
          {steps.map((step, index) => (
            <AnimatedContent
              key={step.title}
              distance={24}
              duration={0.7}
              threshold={0.15}
              delay={index * 0.08}
            >
              <div className="flex gap-4">
                <div className="relative flex w-10 justify-center">
                  {index < steps.length - 1 ? (
                    <div className="absolute bottom-[-2rem] top-10 border-l border-dashed border-white/16" />
                  ) : null}
                  <div className="flex h-10 w-10 items-center justify-center rounded-full border border-white/16 bg-[var(--color-neutral-900)]">
                    {index === steps.length - 1 ? (
                      <Rocket className="h-4 w-4 text-[var(--color-primary-400)]" />
                    ) : (
                      <span className="font-display text-sm font-bold text-[var(--color-primary-400)]">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    )}
                  </div>
                </div>
                <div className="flex-1 rounded-[24px] border border-white/8 bg-[rgba(17,25,46,0.92)] p-5">
                  <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-neutral-500)]">
                    {stepDurations[index]}
                  </span>
                  <h3 className="mt-3 text-[17px] font-semibold font-display leading-[1.3] tracking-[-0.005em] text-white md:text-[19px]">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm font-body font-normal leading-[1.7] text-[var(--color-neutral-400)]">
                    {step.description}
                  </p>
                </div>
              </div>
            </AnimatedContent>
          ))}
        </div>
      </div>
    </section>
  );
}
