"use client";

import { Globe2, Star } from "lucide-react";

import AnimatedContent from "@/components/AnimatedContent";

export function ServiceTestimonials({
  testimonials,
}: {
  testimonials: Array<{
    id: string;
    quote: string;
    authorName: string;
    authorRole?: string | null;
    authorCompany?: string | null;
    authorAvatar?: string | null;
    authorCountry?: string | null;
    rating?: number | null;
  }>;
}) {
  const [featured, ...rest] = testimonials;

  if (!featured) {
    return null;
  }

  return (
    <section className="relative overflow-hidden bg-[var(--color-neutral-900)] text-white">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(51,102,255,0.12),transparent_36%)]" />
      <div className="container-shell py-20 md:py-28">
        <div className="mx-auto max-w-4xl text-center">
          <span className="text-sm font-semibold uppercase tracking-[0.12em] text-[var(--color-accent-400)]">
            Client Perspective
          </span>
          <h2 className="mt-5 text-[28px] font-bold font-display leading-[1.15] tracking-[-0.01em] text-white md:text-[36px] lg:text-[44px]">
            What clients notice once delivery starts
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base font-body font-normal leading-[1.75] text-[var(--color-neutral-400)] md:text-lg">
            Confidence usually comes from clarity, responsiveness, and fewer surprises as the work moves from planning into execution.
          </p>
        </div>

        <AnimatedContent distance={28} duration={0.85} threshold={0.15}>
          <div className="mt-14 grid gap-0 overflow-hidden rounded-[34px] border border-white/8 bg-[linear-gradient(180deg,rgba(17,25,46,0.94),rgba(12,20,82,0.9))] shadow-[0_30px_70px_rgba(0,0,0,0.3)] lg:grid-cols-[minmax(0,1fr)_300px]">
            <div className="px-8 py-10 md:px-12 md:py-12">
              <div className="flex gap-1 text-amber-400">
                {Array.from({ length: featured.rating || 5 }).map((_, index) => (
                  <Star key={index} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <span className="mt-8 block text-6xl font-display leading-none text-[var(--color-primary-400)]/20">
                &ldquo;
              </span>
              <blockquote className="mt-4 max-w-3xl text-2xl font-medium font-display leading-[1.35] tracking-[-0.02em] text-white md:text-[34px]">
                {featured.quote}
              </blockquote>
            </div>

            <div className="border-t border-white/8 bg-[rgba(7,13,31,0.74)] px-8 py-10 lg:border-l lg:border-t-0">
              <span className="text-sm font-semibold uppercase tracking-[0.12em] text-[var(--color-accent-400)]">
                Delivery Signal
              </span>
              <div className="mt-8 rounded-[24px] border border-white/8 bg-white/6 p-6 backdrop-blur-sm">
                <h3 className="text-lg font-semibold font-display text-white">
                  {featured.authorName}
                </h3>
                <p className="mt-1 text-sm font-body font-normal leading-[1.6] text-[var(--color-neutral-400)]">
                  {[featured.authorRole, featured.authorCompany].filter(Boolean).join(" / ")}
                </p>
                {featured.authorCountry ? (
                  <span className="mt-4 inline-flex items-center gap-2 text-sm font-body font-normal leading-[1.6] text-[var(--color-neutral-500)]">
                    <Globe2 className="h-4 w-4" />
                    {featured.authorCountry}
                  </span>
                ) : null}
              </div>

              <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
                <div className="rounded-[22px] border border-white/8 bg-white/4 px-5 py-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-neutral-500)]">
                    What stands out
                  </p>
                  <p className="mt-2 text-sm font-body font-normal leading-[1.7] text-[var(--color-neutral-300)]">
                    Clear communication and visible progress across the delivery cycle.
                  </p>
                </div>
                <div className="rounded-[22px] border border-white/8 bg-white/4 px-5 py-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-neutral-500)]">
                    Delivery quality
                  </p>
                  <p className="mt-2 text-sm font-body font-normal leading-[1.7] text-[var(--color-neutral-300)]">
                    Fewer handoff gaps, faster decisions, and stronger launch readiness.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </AnimatedContent>

        {rest.length > 0 ? (
          <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {rest.map((testimonial, index) => (
              <AnimatedContent
                key={testimonial.id}
                distance={20}
                duration={0.7}
                threshold={0.15}
                delay={index * 0.08}
              >
                <div className="rounded-[28px] border border-white/8 bg-[rgba(17,25,46,0.82)] p-7">
                  <div className="mb-4 flex gap-1 text-amber-400">
                    {Array.from({ length: testimonial.rating || 5 }).map((_, starIndex) => (
                      <Star key={starIndex} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                  <p className="text-base italic leading-relaxed text-[var(--color-neutral-200)]">
                    {testimonial.quote}
                  </p>
                  <div className="mt-6 flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--color-primary-800)] font-display text-sm font-semibold text-[var(--color-primary-300)]">
                      {testimonial.authorName
                        .split(" ")
                        .map((part) => part[0])
                        .join("")
                        .slice(0, 2)}
                    </div>
                    <div>
                      <h3 className="text-base font-semibold font-display text-white">
                        {testimonial.authorName}
                      </h3>
                      <p className="mt-0.5 text-xs font-body font-normal leading-[1.6] text-[var(--color-neutral-400)]">
                        {[testimonial.authorRole, testimonial.authorCompany].filter(Boolean).join(" / ")}
                      </p>
                    </div>
                    {testimonial.authorCountry ? (
                      <span className="ml-auto inline-flex items-center gap-1 text-xs font-body font-normal leading-[1.6] text-[var(--color-neutral-500)]">
                        <Globe2 className="h-3.5 w-3.5" />
                        {testimonial.authorCountry}
                      </span>
                    ) : null}
                  </div>
                </div>
              </AnimatedContent>
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}
