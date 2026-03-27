"use client";

import { motion, useScroll, useSpring } from "framer-motion";

import { ServiceMobileCTA } from "@/components/public/sections/service/ServiceMotion";

export function ServicePageChrome() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    mass: 0.2,
  });

  return (
    <>
      <motion.div
        className="fixed left-0 right-0 top-0 z-[100] h-[3px] origin-left bg-gradient-to-r from-[var(--color-primary-600)] via-[var(--color-accent-500)] to-[var(--color-primary-400)]"
        style={{ scaleX, transformOrigin: "left" }}
      />
      <ServiceMobileCTA />
    </>
  );
}
