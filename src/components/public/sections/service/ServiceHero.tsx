"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

import Magnet from "@/components/Magnet";
import Particles from "@/components/Particles";
import { Breadcrumb } from "@/components/public/layout/Breadcrumb";
import { Button } from "@/components/public/ui/Button";
import { cn } from "@/lib/utils";

export function ServiceHero({
  breadcrumbs,
  title,
  headline,
  description,
  answerCapsule,
  stats,
}: {
  breadcrumbs: Array<{ label: string; href?: string }>;
  title: string;
  headline?: string | null;
  description?: string | null;
  answerCapsule?: string | null;
  stats: Array<{ label: string; value: string }>;
}) {
  const capsuleText =
    answerCapsule ||
    description ||
    `AlphaGate helps teams turn ${title.toLowerCase()} intent into a deliverable roadmap, an execution-ready system, and a launch path that holds up under real pressure.`;
  const safeStats = stats.every((stat) => stat.value.length <= 18) ? stats.slice(0, 3) : [];
  const heroWords = (headline || title).split(" ");
  const accentWord = heroWords.pop() || title;
  const leadingWords = heroWords.join(" ");

  return (
    <section className="relative overflow-hidden bg-[var(--color-neutral-950)] text-white shadow-[0_20px_40px_rgba(0,0,0,0.3)]">
      <div className="pointer-events-none absolute inset-0 opacity-65">
        <Particles
          particleCount={72}
          particleColors={["#3366ff", "#06b6d4"]}
          particleBaseSize={1}
          alphaParticles
          speed={0.02}
          particleSpread={42}
          disableRotation
          className="h-full w-full"
        />
      </div>
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(2,6,23,0.4),rgba(2,6,23,0)_20%,rgba(2,6,23,0.2)_100%)]" />
      <div className="pointer-events-none absolute right-[-8rem] top-[-4rem] h-[30rem] w-[30rem] rounded-full bg-[rgba(51,102,255,0.14)] blur-3xl" />
      <div className="pointer-events-none absolute bottom-[-5rem] left-[-3rem] h-[24rem] w-[24rem] rounded-full bg-[rgba(6,182,212,0.08)] blur-3xl" />

      <div className="container-shell relative py-20 md:py-28 lg:min-h-[820px] lg:flex lg:flex-col lg:justify-center">
        <Breadcrumb items={breadcrumbs} light />

        <div className="mt-10 grid items-center gap-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(340px,0.85fr)] lg:gap-16">
          <div className="relative z-10">
            <motion.div
              className="inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-4 py-2 backdrop-blur-md"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="inline-flex h-2.5 w-2.5 rounded-full bg-[var(--color-accent-400)] shadow-[0_0_16px_rgba(34,211,238,0.7)]" />
              <span className="text-sm font-semibold uppercase tracking-[0.12em] text-[var(--color-accent-400)]">
                Delivery Status: Active
              </span>
            </motion.div>

            <motion.h1
              className="mt-7 text-[42px] font-black font-display leading-[0.95] tracking-[-0.04em] text-white md:text-[56px] lg:text-[84px]"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            >
              {leadingWords ? (
                <>
                  {leadingWords}
                  <br />
                </>
              ) : null}
              <span className="bg-[linear-gradient(135deg,#dfe4fe_0%,#85adff_40%,#22d3ee_100%)] bg-clip-text italic text-transparent">
                {accentWord}
              </span>
            </motion.h1>

            <motion.p
              className="mt-8 max-w-xl text-lg font-body font-normal leading-[1.75] text-[var(--color-neutral-300)] md:text-xl"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            >
              {description ||
                `AlphaGate structures ${title.toLowerCase()} engagements so strategy, delivery, and launch readiness move as one system instead of three separate conversations.`}
            </motion.p>

            <motion.div
              className="mt-8 max-w-2xl rounded-[28px] border border-[rgba(133,173,255,0.18)] bg-[rgba(17,25,46,0.82)] p-6 shadow-[0_20px_50px_rgba(2,6,23,0.28)] backdrop-blur-xl"
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--color-accent-400)]">
                Structured Engagement Summary
              </span>
              <p className="mt-3 text-base font-body leading-[1.75] text-[var(--color-neutral-300)]">
                {capsuleText}
              </p>
            </motion.div>

            <motion.div
              className="mt-9 flex flex-wrap gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
            >
              <Magnet padding={80} magnetStrength={4}>
                <Button
                  href="/contact"
                  size="lg"
                  className="rounded-xl bg-[var(--color-primary-600)] px-8 py-4 font-display font-bold text-white shadow-[0_10px_30px_rgba(26,68,245,0.35)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[var(--color-primary-700)] hover:shadow-[0_14px_38px_rgba(26,68,245,0.42)]"
                >
                  Get Free Consultation
                </Button>
              </Magnet>
              <Button
                href="/case-studies"
                variant="outline"
                size="lg"
                className="rounded-xl border border-white/16 bg-white/5 px-8 py-4 font-display font-bold text-white backdrop-blur-md hover:bg-white/10 hover:text-white"
              >
                View Related Work
                <ArrowRight className="h-4 w-4" />
              </Button>
            </motion.div>
          </div>

          <motion.div
            className="relative hidden h-[620px] lg:block"
            initial={{ opacity: 0, x: 28 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="absolute inset-0 rounded-[36px] border border-white/10 bg-[linear-gradient(160deg,rgba(17,25,46,0.96),rgba(7,13,31,0.88))] shadow-[0_30px_80px_rgba(0,0,0,0.45)]" />
            <div className="absolute inset-5 rounded-[30px] border border-white/8 bg-[radial-gradient(circle_at_top_left,rgba(133,173,255,0.14),transparent_30%),linear-gradient(180deg,rgba(255,255,255,0.03),rgba(255,255,255,0.01))]" />
            <div className="absolute inset-0 rounded-[36px] [background-image:linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] [background-size:64px_64px] opacity-40" />

            <motion.div
              className="absolute inset-[18%] rounded-full border border-[rgba(133,173,255,0.22)]"
              animate={{ rotate: 360 }}
              transition={{ duration: 32, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
            />
            <motion.div
              className="absolute inset-[27%] rounded-full border border-dashed border-[rgba(34,211,238,0.24)]"
              animate={{ rotate: -360 }}
              transition={{ duration: 28, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
            />
            <div className="absolute left-1/2 top-1/2 h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(133,173,255,0.32),rgba(51,102,255,0.08),transparent_72%)] blur-2xl" />

            <div className="absolute left-10 top-10 rounded-2xl border border-white/12 bg-[rgba(255,255,255,0.04)] px-5 py-4 backdrop-blur-md">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--color-accent-400)]">
                Architecture Layer
              </p>
              <p className="mt-2 font-display text-lg font-bold text-white">
                Precision-led delivery
              </p>
            </div>

            <div className="absolute bottom-10 left-10 right-10 rounded-[28px] border border-white/10 bg-[rgba(7,13,31,0.76)] p-6 backdrop-blur-xl">
              <div className={cn("grid gap-5", safeStats.length > 0 ? "grid-cols-3" : "grid-cols-1")}>
                {safeStats.length > 0 ? (
                  safeStats.map((stat, index) => (
                    <div key={stat.label} className="relative">
                      <span className="block text-[32px] font-black font-display tracking-[-0.04em] text-[var(--color-primary-50)]">
                        {stat.value}
                      </span>
                      <span className="mt-2 block max-w-[120px] text-xs font-body font-medium uppercase tracking-[0.12em] text-[var(--color-neutral-400)]">
                        {stat.label}
                      </span>
                      {index < safeStats.length - 1 ? (
                        <span className="absolute right-0 top-1 hidden h-12 w-px bg-white/10 xl:block" />
                      ) : null}
                    </div>
                  ))
                ) : (
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--color-accent-400)]">
                      AlphaGate Delivery
                    </p>
                    <p className="mt-2 text-sm font-body font-normal leading-[1.7] text-[var(--color-neutral-300)]">
                      Strategy, execution, launch support, and post-release optimization aligned in one operating system.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
