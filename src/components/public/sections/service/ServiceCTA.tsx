"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useState } from "react";

import Aurora from "@/components/Aurora";
import Magnet from "@/components/Magnet";
import Particles from "@/components/Particles";
import { Button } from "@/components/public/ui/Button";

export function ServiceCTA({ serviceTitle }: { serviceTitle: string }) {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  return (
    <section
      id="service-cta-section"
      className="relative overflow-hidden bg-[var(--color-neutral-950)] text-white shadow-[0_20px_40px_rgba(0,0,0,0.3)]"
    >
      <div className="pointer-events-none absolute inset-0">
        <Aurora colorStops={["#0c1452", "#1a44f5", "#06b6d4"]} speed={0.4} blend={0.55} />
      </div>
      <div className="pointer-events-none absolute inset-0 opacity-40">
        <Particles
          particleCount={46}
          particleColors={["#ffffff"]}
          particleBaseSize={0.8}
          speed={0.02}
          particleSpread={42}
          alphaParticles
          disableRotation
          className="h-full w-full"
        />
      </div>

      <div className="container-shell relative py-24 md:py-28">
        <div className="rounded-[34px] border border-white/8 bg-[rgba(7,13,31,0.72)] p-8 shadow-[0_30px_70px_rgba(0,0,0,0.32)] backdrop-blur-xl md:p-12">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_340px] lg:items-end">
            <div>
              <span className="text-sm font-semibold uppercase tracking-[0.12em] text-[var(--color-accent-400)]">
                Launch Next
              </span>
              <motion.h2
                className="mt-5 text-[36px] font-black font-display leading-[1.05] tracking-[-0.03em] text-white md:text-[52px]"
                initial={{ opacity: 0, filter: "blur(10px)", y: 10 }}
                whileInView={{ opacity: 1, filter: "blur(0px)", y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              >
                Start Your {serviceTitle} Project
              </motion.h2>
              <p className="mt-5 max-w-2xl text-lg font-body font-normal leading-[1.75] text-[var(--color-neutral-300)]">
                Free 30-minute consultation. Custom quote within 24 hours. No commitment required.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-6 text-sm font-body font-normal leading-[1.6] text-[var(--color-neutral-400)]">
                <span>50+ Projects Delivered</span>
                <span className="hidden h-1 w-1 rounded-full bg-white/20 md:block" />
                <span>15+ Countries</span>
                <span className="hidden h-1 w-1 rounded-full bg-white/20 md:block" />
                <span>8+ Years</span>
              </div>
            </div>

            <div className="rounded-[28px] border border-white/8 bg-white/6 p-6 backdrop-blur-md">
              <Magnet padding={90} magnetStrength={4}>
                <Button
                  href="/contact"
                  size="lg"
                  className="w-full rounded-xl bg-[var(--color-primary-600)] px-8 py-4 font-display text-base font-bold text-white transition-all duration-200 hover:bg-[var(--color-primary-700)]"
                >
                  Schedule Free Consultation
                </Button>
              </Magnet>

              <form
                className="mt-4 flex items-center gap-3"
                onSubmit={(event) => {
                  event.preventDefault();
                  if (!email.trim()) {
                    return;
                  }
                  setSubmitted(true);
                  setEmail("");
                  window.setTimeout(() => setSubmitted(false), 2800);
                }}
              >
                <input
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="your@email.com"
                  className="flex-1 rounded-xl border border-white/14 bg-[rgba(255,255,255,0.06)] px-4 py-3 font-body text-white outline-none placeholder:text-white/38 focus:border-[rgba(133,173,255,0.55)]"
                />
                <button
                  type="submit"
                  className="rounded-xl bg-white px-4 py-3 text-[var(--color-primary-600)] transition-colors hover:bg-[var(--color-neutral-100)]"
                >
                  <ArrowRight className="h-5 w-5" />
                </button>
              </form>

              <a
                href="mailto:info@alphagate.in"
                className="mt-4 inline-flex text-sm font-body font-normal leading-[1.6] text-white/60 transition hover:text-white"
              >
                Or email us directly →
              </a>

              {submitted ? (
                <div className="mt-4 rounded-full border border-white/10 bg-white/8 px-4 py-2 text-sm font-body font-normal leading-[1.6] text-white">
                  Thanks! We&apos;ll be in touch within 24 hours.
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
