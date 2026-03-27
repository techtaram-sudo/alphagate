"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";

import AnimatedContent from "@/components/AnimatedContent";
import CountUp from "@/components/CountUp";
import ShinyText from "@/components/ShinyText";
import { Button } from "@/components/public/ui/Button";
import { cn } from "@/lib/utils";

export function extractMetricParts(value: string) {
  const match = value.match(/-?\d+(?:\.\d+)?/);

  if (!match) {
    return { number: null, prefix: "", suffix: value.trim() };
  }

  const number = Number.parseFloat(match[0]);
  const index = match.index ?? 0;
  const prefix = value.slice(0, index).trim();
  const suffix = value.slice(index + match[0].length).trim();

  return { number, prefix, suffix };
}

export function ServiceSectionHeading({
  label,
  title,
  description,
  dark = false,
  align = "left",
  heading = "blur",
}: {
  label: string;
  title: string;
  description?: string;
  dark?: boolean;
  align?: "left" | "center";
  heading?: "blur" | "split";
}) {
  void heading;

  return (
    <div className={cn("max-w-3xl", align === "center" && "mx-auto text-center")}>
      <div className={cn("flex items-center gap-3", align === "center" && "justify-center")}>
        <span
          className={cn(
            "h-px w-12 rounded-full",
            dark ? "bg-white/20" : "bg-[var(--color-accent-500)]/40",
          )}
        />
        <ShinyText
          text={label}
          speed={3}
          className={cn(
            "text-sm font-semibold uppercase tracking-[0.12em]",
            dark ? "text-[var(--color-accent-400)]" : "text-[var(--color-accent-500)]",
          )}
          color={dark ? "#22d3ee" : "#06b6d4"}
          shineColor={dark ? "#ffffff" : "#1a44f5"}
        />
        <span
          className={cn(
            "h-px w-12 rounded-full",
            dark ? "bg-white/12" : "bg-[var(--color-neutral-200)]",
          )}
        />
      </div>

      <motion.h2
        className={cn(
          "mt-5 text-[28px] font-bold font-display leading-[1.15] tracking-[-0.01em] md:text-[36px] lg:text-[44px]",
          dark ? "text-white" : "text-[var(--color-neutral-900)]",
        )}
        initial={{ opacity: 0, filter: "blur(10px)", y: 10 }}
        whileInView={{ opacity: 1, filter: "blur(0px)", y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        {title}
      </motion.h2>

      {description ? (
        <AnimatedContent
          distance={32}
          duration={0.9}
          threshold={0.2}
          className={cn(
            "mt-5 max-w-2xl text-base font-body font-normal leading-[1.75] md:text-lg",
            "font-body",
            dark ? "text-[var(--color-neutral-400)]" : "text-[var(--color-neutral-600)]",
            align === "center" && "mx-auto",
          )}
        >
          <p>{description}</p>
        </AnimatedContent>
      ) : null}
    </div>
  );
}

export function MotionArrowLink({
  href,
  children,
  dark = false,
  className,
}: {
  href: string;
  children: ReactNode;
  dark?: boolean;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "group inline-flex items-center gap-2 text-sm font-semibold",
        dark ? "text-white/70 hover:text-white" : "text-[var(--color-primary-600)]",
        className,
      )}
    >
      <span>{children}</span>
      <motion.span
        whileHover={{ x: 4 }}
        transition={{ type: "spring", stiffness: 400, damping: 24 }}
      >
        <ArrowRight className="h-4 w-4" />
      </motion.span>
    </Link>
  );
}

export function TiltSurface({
  children,
  className,
  maxAngle = 8,
}: {
  children: ReactNode;
  className?: string;
  maxAngle?: number;
}) {
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const smoothRotateX = useSpring(rotateX, { stiffness: 180, damping: 18 });
  const smoothRotateY = useSpring(rotateY, { stiffness: 180, damping: 18 });
  const glowX = useTransform(smoothRotateY, [-maxAngle, maxAngle], ["42%", "58%"]);
  const glowY = useTransform(smoothRotateX, [-maxAngle, maxAngle], ["58%", "42%"]);

  return (
    <motion.div
      className={cn("relative", className)}
      style={{ rotateX: smoothRotateX, rotateY: smoothRotateY, transformStyle: "preserve-3d" }}
      whileHover={{ y: -6 }}
      onMouseMove={(event) => {
        const rect = event.currentTarget.getBoundingClientRect();
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;
        const rotateAmountX = ((y / rect.height) - 0.5) * -(maxAngle * 2);
        const rotateAmountY = ((x / rect.width) - 0.5) * (maxAngle * 2);
        rotateX.set(rotateAmountX);
        rotateY.set(rotateAmountY);
      }}
      onMouseLeave={() => {
        rotateX.set(0);
        rotateY.set(0);
      }}
      transition={{ duration: 0.3 }}
    >
      <motion.div
        className="pointer-events-none absolute inset-0 rounded-[28px] opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(circle at center, rgba(51,102,255,0.18), rgba(6,182,212,0.08), transparent 72%)",
          backgroundPositionX: glowX,
          backgroundPositionY: glowY,
        }}
      />
      <div className="relative" style={{ transform: "translateZ(24px)" }}>
        {children}
      </div>
    </motion.div>
  );
}

export function MetricValue({
  value,
  className,
}: {
  value: string;
  className?: string;
}) {
  const { number, prefix, suffix } = extractMetricParts(value);

  if (number === null) {
    return (
      <span
        className={cn(
          "block max-w-full text-balance font-display text-[clamp(1.4rem,2vw,2.1rem)] font-semibold leading-[1.04] tracking-[-0.05em] text-white",
          className,
        )}
      >
        {value}
      </span>
    );
  }

  return (
    <span
      className={cn(
        "inline-flex flex-wrap items-end gap-1 bg-[linear-gradient(135deg,#8eb8ff_0%,#22d3ee_45%,#3366ff_100%)] bg-clip-text font-display text-[clamp(2rem,3vw,3.25rem)] font-bold leading-none tracking-[-0.06em] text-transparent",
        className,
      )}
    >
      <span className="inline-flex flex-wrap items-end gap-1">
        {prefix ? <span className="text-base font-medium">{prefix}</span> : null}
        <CountUp to={number} duration={1.8} />
        {suffix ? <span>{suffix}</span> : null}
      </span>
    </span>
  );
}

export function ServiceMobileCTA() {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const target = document.getElementById("service-cta-section");

    if (!target) {
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setHidden(entry.isIntersecting);
      },
      {
        threshold: 0.2,
      },
    );

    observer.observe(target);

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <div
      className={cn(
        "fixed inset-x-0 bottom-0 z-50 border-t border-[var(--color-neutral-200)] bg-white/95 px-4 py-3 shadow-lg backdrop-blur-md transition-all duration-300 md:hidden",
        hidden && "pointer-events-none translate-y-full opacity-0",
      )}
    >
      <Button href="/contact" className="w-full rounded-xl py-3 shadow-[0_0_30px_rgba(26,68,245,0.22)]">
        Get Free Consultation
      </Button>
    </div>
  );
}
