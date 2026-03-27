"use client";

import Image from "next/image";
import { Linkedin } from "lucide-react";

import AnimatedContent from "@/components/AnimatedContent";
import CountUp from "@/components/CountUp";
import Magnet from "@/components/Magnet";
import { ServiceSectionHeading } from "@/components/public/sections/service/ServiceMotion";
import { Button } from "@/components/public/ui/Button";

export function ServiceExperts({
  team,
}: {
  team: Array<{
    id: string;
    name: string;
    role: string;
    bio: string | null;
    photo: string | null;
    expertise?: string[];
    linkedinUrl?: string | null;
  }>;
}) {
  return (
    <section className="bg-[var(--color-neutral-950)] text-white">
      <div className="container-shell py-20 md:py-28">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:items-end">
          <ServiceSectionHeading
            label="The Engineers"
            title="Technical Leadership"
            description="The specialists responsible for planning, execution quality, and delivery stability across the engagement."
            dark
          />

          <div className="rounded-[30px] border border-white/8 bg-[rgba(17,25,46,0.9)] px-8 py-7 shadow-[0_20px_48px_rgba(0,0,0,0.28)]">
            <div className="flex flex-wrap gap-6">
              <StatPair value={30} suffix="+" label="Specialists" />
              <div className="hidden h-8 w-px bg-white/10 lg:block" />
              <StatPair value={50} suffix="+" label="Projects" />
              <div className="hidden h-8 w-px bg-white/10 lg:block" />
              <StatPair value={15} suffix="+" label="Countries" />
            </div>
          </div>
        </div>

        <div className="mt-14 grid gap-8 sm:grid-cols-2 xl:grid-cols-4">
          {team.map((member, index) => (
            <AnimatedContent
              key={member.id}
              distance={24}
              duration={0.75}
              threshold={0.15}
              delay={index * 0.08}
            >
              <article className="group relative overflow-hidden rounded-[28px] border border-white/8 bg-[rgba(17,25,46,0.82)] shadow-[0_22px_50px_rgba(0,0,0,0.28)] transition-all duration-300 hover:-translate-y-1 hover:border-[rgba(133,173,255,0.24)]">
                <div className="relative aspect-[4/5] overflow-hidden">
                  {member.photo ? (
                    <Image
                      src={member.photo}
                      alt={member.name}
                      width={720}
                      height={900}
                      sizes="(min-width: 1280px) 22vw, (min-width: 640px) 44vw, 100vw"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-[linear-gradient(135deg,var(--color-primary-700),var(--color-neutral-900))]">
                      <span className="font-display text-6xl font-black tracking-[-0.05em] text-white/88">
                        {member.name
                          .split(" ")
                          .map((part) => part[0])
                          .join("")
                          .slice(0, 2)}
                      </span>
                    </div>
                  )}
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[rgba(2,6,23,0.92)] to-transparent" />
                  {member.linkedinUrl ? (
                    <a
                      href={member.linkedinUrl}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${member.name} LinkedIn profile`}
                      className="absolute right-5 top-5 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-[rgba(7,13,31,0.62)] text-white/80 backdrop-blur-md transition-colors hover:text-[var(--color-accent-400)]"
                    >
                      <Linkedin className="h-4 w-4" />
                    </a>
                  ) : null}
                </div>

                <div className="px-6 pb-6 pt-5">
                  <h3 className="text-lg font-bold font-display text-white">
                    {member.name}
                  </h3>
                  <p className="mt-1 text-sm font-body font-normal leading-[1.6] text-[var(--color-neutral-400)]">
                    {member.role}
                  </p>

                  {member.bio ? (
                    <p className="mt-4 line-clamp-3 text-sm font-body font-normal leading-[1.7] text-[var(--color-neutral-300)]">
                      {member.bio}
                    </p>
                  ) : null}

                  {(member.expertise || []).filter(Boolean).length > 0 ? (
                    <div className="mt-4 flex flex-wrap gap-2">
                      {(member.expertise || []).filter(Boolean).slice(0, 3).map((item) => (
                        <span
                          key={item}
                          className="rounded-full border border-white/10 bg-white/6 px-3 py-1 text-[11px] font-semibold font-body uppercase tracking-[0.08em] text-[var(--color-accent-400)]"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  ) : null}
                </div>
              </article>
            </AnimatedContent>
          ))}
        </div>

        <div className="mt-12 flex flex-col gap-6 rounded-[30px] border border-white/8 bg-[rgba(17,25,46,0.9)] p-8 text-white lg:flex-row lg:items-center lg:justify-between">
          <p className="max-w-2xl text-base font-body font-normal leading-[1.75] text-[var(--color-neutral-300)] md:text-lg">
            The delivery team is structured to keep architecture, implementation, and launch readiness connected all the way through execution.
          </p>
          <Magnet padding={70} magnetStrength={4}>
            <Button
              href="/contact"
              className="rounded-xl bg-[var(--color-primary-600)] px-7 py-3 font-display font-bold text-white transition-colors hover:bg-[var(--color-primary-700)]"
            >
              Start a Project
            </Button>
          </Magnet>
        </div>
      </div>
    </section>
  );
}

function StatPair({ value, suffix, label }: { value: number; suffix: string; label: string }) {
  return (
    <div className="flex items-baseline gap-2">
      <span className="font-display text-4xl font-black tracking-[-0.06em] text-white">
        <CountUp to={value} duration={1.6} />
        {suffix}
      </span>
      <span className="font-body text-sm text-[var(--color-neutral-400)]">{label}</span>
    </div>
  );
}
