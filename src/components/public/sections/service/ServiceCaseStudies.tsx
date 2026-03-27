"use client";

import Image from "next/image";
import { ArrowRight, Blocks } from "lucide-react";
import { motion } from "framer-motion";

import AnimatedContent from "@/components/AnimatedContent";
import { MotionArrowLink, ServiceSectionHeading } from "@/components/public/sections/service/ServiceMotion";

export function ServiceCaseStudies({
  caseStudies,
  serviceTitle,
}: {
  caseStudies: Array<{
    id: string;
    title: string;
    slug: string;
    description: string | null;
    featuredImage: string | null;
    metric: string | null;
  }>;
  serviceTitle: string;
}) {
  return (
    <section className="bg-white text-[var(--color-neutral-900)]">
      <div className="container-shell py-20 md:py-28">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <ServiceSectionHeading
            label="Portfolio"
            title={`Proof from related ${serviceTitle.toLowerCase()} delivery`}
            description="Examples of delivery where technical clarity, execution quality, and measurable impact stayed aligned."
          />
          <MotionArrowLink href="/case-studies">View All Case Studies</MotionArrowLink>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {caseStudies.map((caseStudy, index) => (
            <AnimatedContent
              key={caseStudy.id}
              distance={24}
              duration={0.75}
              threshold={0.15}
              delay={index * 0.08}
              className={index === 0 ? "md:col-span-2" : undefined}
            >
              <a
                href={`/case-studies/${caseStudy.slug}`}
                className="group block overflow-hidden rounded-[30px] border border-[var(--color-neutral-200)] bg-[var(--color-neutral-50)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-card-hover"
              >
                <div className={`relative overflow-hidden ${index === 0 ? "aspect-[16/9]" : "aspect-[16/10]"}`}>
                  {caseStudy.featuredImage ? (
                    <Image
                      src={caseStudy.featuredImage}
                      alt={caseStudy.title}
                      fill
                      sizes="(min-width: 1280px) 50vw, (min-width: 768px) 50vw, 100vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center bg-[linear-gradient(135deg,var(--color-primary-900),var(--color-neutral-900))]">
                      <Blocks className="h-16 w-16 text-[rgba(133,173,255,0.4)]" />
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-[rgba(2,6,23,0.65)] to-transparent" />
                  <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1.5 text-xs font-semibold font-display text-[var(--color-neutral-900)]">
                    Featured Work
                  </span>
                </div>

                <div className={`p-6 ${index === 0 ? "md:grid md:grid-cols-[minmax(0,1fr)_220px] md:items-end md:gap-8 md:p-8" : ""}`}>
                  <div>
                    <h3 className="text-[17px] font-semibold font-display leading-[1.3] tracking-[-0.005em] text-[var(--color-neutral-900)] transition-colors group-hover:text-[var(--color-primary-600)] md:text-[19px]">
                      {caseStudy.title}
                    </h3>
                    <p className="mt-3 text-base font-body font-normal leading-[1.75] text-[var(--color-neutral-600)] md:text-lg">
                      {caseStudy.description || "A focused delivery example from the AlphaGate portfolio."}
                    </p>
                    <div className="mt-5 inline-flex items-center gap-1 font-display text-sm font-medium text-[var(--color-primary-600)]">
                      <span>Read Case Study</span>
                      <motion.span whileHover={{ x: 4 }} transition={{ type: "spring", stiffness: 400, damping: 24 }}>
                        <ArrowRight className="h-4 w-4" />
                      </motion.span>
                    </div>
                  </div>

                  {caseStudy.metric ? (
                    <div className="mt-6 rounded-[22px] border border-[var(--color-primary-100)] bg-white px-5 py-4 shadow-card md:mt-0">
                      <span className="text-sm font-semibold uppercase tracking-[0.12em] text-[var(--color-accent-500)]">
                        Result
                      </span>
                      <p className="mt-2 font-display text-lg font-bold text-[var(--color-primary-700)]">
                        {caseStudy.metric}
                      </p>
                    </div>
                  ) : null}
                </div>
              </a>
            </AnimatedContent>
          ))}
        </div>
      </div>
    </section>
  );
}
