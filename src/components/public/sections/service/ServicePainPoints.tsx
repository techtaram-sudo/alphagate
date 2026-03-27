"use client";

import { motion } from "framer-motion";
import { AlertTriangle } from "lucide-react";

import { ServiceSectionHeading } from "@/components/public/sections/service/ServiceMotion";

export function ServicePainPoints({
  painPoints,
}: {
  painPoints: Array<{ title: string; description: string }>;
}) {
  const visiblePoints = painPoints.slice(0, 4);
  const gridClass =
    visiblePoints.length >= 4 ? "xl:grid-cols-4 md:grid-cols-2" : "md:grid-cols-3";

  return (
    <section className="bg-white text-[var(--color-neutral-900)]">
      <div className="container-shell py-20 md:py-28">
        <div className="max-w-4xl">
          <ServiceSectionHeading
            label="The Friction"
            title="Challenges Businesses Face"
            description="The places where delivery slows down, risk increases, or systems become harder to operate than they should be."
          />
        </div>

        <motion.div
          className={`mt-16 grid gap-6 ${gridClass}`}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.08 } } }}
        >
          {visiblePoints.map((item, index) => (
            <motion.div
              key={item.title}
              variants={{ hidden: { opacity: 0, y: 24 }, visible: { opacity: 1, y: 0 } }}
              className="group relative overflow-hidden rounded-[30px] border border-[var(--color-neutral-200)] bg-[var(--color-neutral-50)] p-8 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--color-primary-300)] hover:bg-white hover:shadow-card"
            >
              <div className="pointer-events-none absolute right-6 top-6 font-display text-5xl font-black tracking-[-0.06em] text-[var(--color-neutral-200)] transition-colors duration-300 group-hover:text-[rgba(51,102,255,0.14)]">
                {String(index + 1).padStart(2, "0")}
              </div>
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--color-primary-50)] text-[var(--color-primary-600)]">
                <AlertTriangle className="h-6 w-6" />
              </div>
              <h3 className="mt-10 max-w-[15rem] text-[17px] font-semibold font-display leading-[1.3] tracking-[-0.005em] text-[var(--color-neutral-900)] md:text-[19px]">
                {item.title}
              </h3>
              <p className="mt-4 text-base font-body font-normal leading-[1.75] text-[var(--color-neutral-600)]">
                {item.description}
              </p>
              <div className="mt-6 h-px w-14 bg-[var(--color-neutral-200)] transition-all duration-500 group-hover:w-full group-hover:bg-[var(--color-primary-200)]" />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
