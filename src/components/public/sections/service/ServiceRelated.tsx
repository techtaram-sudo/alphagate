"use client";

import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

import AnimatedContent from "@/components/AnimatedContent";
import { ServiceSectionHeading } from "@/components/public/sections/service/ServiceMotion";
import { IconByName } from "@/components/shared/IconMap";

export function ServiceRelated({
  services,
}: {
  services: Array<{
    id: string;
    title: string;
    slug: string;
    shortDescription: string | null;
    icon: string | null;
  }>;
}) {
  return (
    <section className="bg-[var(--color-neutral-950)] text-white">
      <div className="container-shell py-20 md:py-24">
        <ServiceSectionHeading
          label="Adjacent Scope"
          title="You Might Also Need"
          description="Related service lines that typically strengthen the outcome or close capability gaps around the core engagement."
          dark
        />

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {services.map((service, index) => (
            <AnimatedContent
              key={service.id}
              distance={22}
              duration={0.75}
              threshold={0.15}
              delay={index * 0.08}
            >
              <a
                href={`/services/${service.slug}`}
                className="group block rounded-[30px] border border-white/8 bg-[rgba(17,25,46,0.9)] p-8 transition-all duration-300 hover:-translate-y-1 hover:border-[rgba(133,173,255,0.24)]"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--color-primary-600)] text-white">
                  <IconByName name={service.icon || "Blocks"} className="h-6 w-6" />
                </div>
                <h3 className="mt-8 text-[22px] font-bold font-display leading-[1.18] tracking-[-0.02em] text-white">
                  {service.title}
                </h3>
                <p className="mt-3 text-sm font-body font-normal leading-[1.7] text-[var(--color-neutral-400)]">
                  {service.shortDescription || "A related AlphaGate service line with complementary delivery scope."}
                </p>
                <div className="mt-8 inline-flex items-center gap-2 text-sm font-semibold font-display text-[var(--color-primary-400)]">
                  <span>Explore Service</span>
                  <motion.span whileHover={{ x: 4 }} transition={{ type: "spring", stiffness: 400, damping: 24 }}>
                    <ArrowRight className="h-4 w-4" />
                  </motion.span>
                </div>
              </a>
            </AnimatedContent>
          ))}
        </div>
      </div>
    </section>
  );
}
