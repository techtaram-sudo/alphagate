"use client";

import { Award } from "lucide-react";

import AnimatedContent from "@/components/AnimatedContent";
import { ServiceSectionHeading } from "@/components/public/sections/service/ServiceMotion";

export function ServiceTrust({
  certifications,
  partnerships,
}: {
  certifications: string[];
  partnerships: string[];
}) {
  return (
    <section className="bg-[var(--color-neutral-950)] text-white">
      <div className="container-shell py-20 md:py-24">
        <ServiceSectionHeading
          label="Network"
          title="Credentials & Partnerships"
          description="The standards, certifications, and technology familiarity that reduce risk before implementation begins."
          dark
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]">
          <div className="rounded-[30px] border border-white/8 bg-[rgba(17,25,46,0.92)] p-8">
            <span className="text-sm font-semibold uppercase tracking-[0.12em] text-[var(--color-accent-400)]">
              Verified Credentials
            </span>
            <div className="mt-6 space-y-4">
              {certifications.map((item, index) => (
                <AnimatedContent
                  key={item}
                  distance={16}
                  duration={0.55}
                  threshold={0.15}
                  delay={index * 0.06}
                >
                  <div className="flex items-center gap-3 border-l border-white/10 pl-4">
                    <Award className="h-5 w-5 text-[var(--color-primary-400)]" />
                    <h3 className="text-sm font-semibold font-display text-white">
                      {item}
                    </h3>
                  </div>
                </AnimatedContent>
              ))}
            </div>
          </div>

          <div className="rounded-[30px] border border-white/8 bg-[rgba(7,13,31,0.96)] p-8">
            <span className="text-sm font-semibold uppercase tracking-[0.12em] text-[var(--color-accent-400)]">
              Technology Partnerships
            </span>
            <div className="mt-6 flex flex-wrap gap-3">
              {partnerships.map((item, index) => (
                <AnimatedContent
                  key={item}
                  distance={14}
                  duration={0.45}
                  threshold={0.15}
                  delay={index * 0.05}
                >
                  <span className="rounded-full border border-white/10 bg-white/6 px-5 py-2 text-sm font-body font-normal text-[var(--color-neutral-300)] transition-all duration-200 hover:border-[var(--color-primary-500)] hover:bg-[var(--color-primary-600)] hover:text-white">
                    {item}
                  </span>
                </AnimatedContent>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
