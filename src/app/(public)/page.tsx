import { ArrowRight, Globe2, Layers3, Sparkles } from "lucide-react";
import Image from "next/image";

import { FadeIn } from "@/components/public/animations/FadeIn";
import { StaggerChildren } from "@/components/public/animations/StaggerChildren";
import { Button } from "@/components/public/ui/Button";
import { CaseStudyCard } from "@/components/public/ui/CaseStudyCard";
import { ServiceCard } from "@/components/public/ui/ServiceCard";
import { SectionHeading } from "@/components/public/ui/SectionHeading";
import { StatCounter } from "@/components/public/ui/StatCounter";
import { TestimonialCard } from "@/components/public/ui/TestimonialCard";
import { ArticlePreviewCard } from "@/components/public/ui/ArticlePreviewCard";
import { prisma } from "@/lib/db";
import { homeFallbackStats, siteConfig } from "@/lib/site";
import { getHomeVisibility } from "@/lib/visibility";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [services, featuredCases, latestCases, testimonials, latestPosts, visibility] =
    await Promise.all([
      prisma.service.findMany({
        where: { deletedAt: null, status: "PUBLISHED" },
        orderBy: { displayOrder: "asc" },
      }),
      prisma.caseStudy.findMany({
        where: { deletedAt: null, status: "PUBLISHED", isFeatured: true },
        take: 3,
        orderBy: { updatedAt: "desc" },
      }),
      prisma.caseStudy.findMany({
        where: { deletedAt: null, status: "PUBLISHED" },
        take: 3,
        orderBy: { updatedAt: "desc" },
      }),
      prisma.testimonial.findMany({
        where: { isActive: true, isFeatured: true },
        take: 3,
        orderBy: { displayOrder: "asc" },
      }),
      prisma.post.findMany({
        where: { deletedAt: null, status: "PUBLISHED" },
        orderBy: { publishedAt: "desc" },
        take: 3,
        include: {
          author: { select: { name: true } },
          category: { select: { name: true } },
        },
      }),
      getHomeVisibility(),
    ]);

  const caseStudies = featuredCases.length > 0 ? featuredCases : latestCases;
  const homeTestimonials =
    testimonials.length > 0
      ? testimonials
      : [
          {
            id: "fallback-1",
            quote:
              "AlphaGate brought structure, speed, and calmer execution to a roadmap that had been drifting for months.",
            authorName: "Growth Lead",
            authorRole: "Product & Growth",
            authorCompany: "Fintech Client",
            authorAvatar: null,
            rating: 5,
          },
        ];

  return (
    <>
      {visibility.hero ? (
        <section className="relative overflow-hidden bg-[linear-gradient(135deg,#020617_0%,#0c1452_44%,#0f172a_100%)] text-white">
          <div className="absolute inset-0 mesh-overlay opacity-40" />
          <div className="absolute left-[-10%] top-[-15%] h-80 w-80 rounded-full bg-[rgba(51,102,255,0.16)] blur-3xl" />
          <div className="absolute bottom-[-10%] right-[-8%] h-72 w-72 rounded-full bg-[rgba(6,182,212,0.14)] blur-3xl" />
          <div className="container-shell relative flex min-h-[75vh] items-center py-20 md:min-h-[90vh]">
            <div className="grid w-full gap-16 lg:grid-cols-[minmax(0,0.62fr)_minmax(0,0.38fr)] lg:items-center">
              <div className="max-w-3xl">
                <FadeIn>
                  <p className="section-label text-[var(--color-accent-400)]">
                    Blockchain · Web3 · AI
                  </p>
                </FadeIn>
                <FadeIn delay={0.08}>
                  <h1 className="mt-5 font-display text-[3.3rem] font-semibold leading-[0.92] tracking-[-0.07em] text-white md:text-[5.8rem]">
                    We Build, Launch &
                    <br />
                    Scale Digital Products
                  </h1>
                </FadeIn>
                <FadeIn delay={0.16}>
                  <p className="mt-6 max-w-2xl text-lg leading-8 text-[var(--color-neutral-300)] md:text-xl">
                    AlphaGate helps teams ship blockchain platforms, growth systems, AI workflows, and product-ready digital experiences from one execution partner.
                  </p>
                </FadeIn>
                <FadeIn delay={0.24}>
                  <div className="mt-8 flex flex-wrap gap-3">
                    <Button href="/contact" size="lg" iconRight={ArrowRight}>
                      Get Free Consultation
                    </Button>
                    <Button href="/case-studies" size="lg" variant="outline" className="border-white/15 bg-transparent text-white hover:bg-white/10">
                      View Our Work
                    </Button>
                  </div>
                </FadeIn>
                <FadeIn delay={0.32}>
                  <p className="mt-8 text-sm uppercase tracking-[0.18em] text-[var(--color-neutral-400)]">
                    50+ Projects · 8+ Years · India & USA · 24/7 Support
                  </p>
                </FadeIn>
              </div>

              <FadeIn delay={0.18} className="hidden lg:block">
                <div className="relative h-[420px]">
                  <div className="absolute inset-0 grid grid-cols-6 gap-3">
                    {Array.from({ length: 36 }).map((_, index) => (
                      <div
                        key={index}
                        className="rounded-2xl border border-white/10 bg-[rgba(51,102,255,0.12)] backdrop-blur-sm"
                        style={{
                          transform: `translateY(${Math.sin(index) * 7}px)`,
                        }}
                      />
                    ))}
                  </div>
                  <div className="absolute left-12 top-10 w-60 rounded-[32px] border border-white/10 bg-white/8 p-6 backdrop-blur-xl">
                    <p className="text-xs uppercase tracking-[0.18em] text-[var(--color-accent-400)]">
                      Delivery Lens
                    </p>
                    <p className="mt-4 font-display text-3xl font-semibold leading-tight">
                      Strategy connected to actual execution.
                    </p>
                  </div>
                  <div className="absolute bottom-8 right-8 w-64 rounded-[32px] border border-white/10 bg-white/8 p-6 backdrop-blur-xl">
                    <p className="text-sm text-white/70">
                      Product, launch, SEO, and growth systems designed to survive real deadlines.
                    </p>
                  </div>
                </div>
              </FadeIn>
            </div>
          </div>
        </section>
      ) : null}

      {visibility.trustBar ? (
        <section className="border-y border-[var(--color-neutral-200)] bg-[var(--color-neutral-50)] py-8">
          <div className="container-shell overflow-hidden">
            <div className="marquee-track gap-14 text-sm font-semibold uppercase tracking-[0.18em] text-[var(--color-neutral-500)]">
              {["Polygon", "Chainlink", "AWS", "Next.js", "Ethereum", "Google Cloud", "Solana", "Resend"].map(
                (item) => (
                  <span key={item}>{item}</span>
                ),
              )}
              {["Polygon", "Chainlink", "AWS", "Next.js", "Ethereum", "Google Cloud", "Solana", "Resend"].map(
                (item, index) => (
                  <span key={`${item}-${index}`}>{item}</span>
                ),
              )}
            </div>
          </div>
        </section>
      ) : null}

      {visibility.services ? (
        <section className="bg-white">
          <div className="container-shell py-20">
            <SectionHeading
              label="Services"
              title="Execution across product, growth, and technical delivery"
              description="Eight service lines built to help teams move from roadmap ambiguity to launch-ready systems."
            />
            <StaggerChildren className="mt-10 grid gap-8 md:grid-cols-2 xl:grid-cols-4">
              {services.map((service) => (
                <FadeIn key={service.id}>
                  <ServiceCard
                    title={service.title}
                    description={service.shortDescription || "A practical AlphaGate service line focused on execution-ready delivery."}
                    href={`/services/${service.slug}`}
                    icon={service.icon}
                  />
                </FadeIn>
              ))}
            </StaggerChildren>
          </div>
        </section>
      ) : null}

      {visibility.whyAlphaGate ? (
        <section className="bg-[var(--color-neutral-50)]">
          <div className="container-shell py-20">
            <SectionHeading
              label="Why AlphaGate"
              title="A calmer way to move from ambition to shipped work"
              description="We reduce friction across planning, execution, and launch so teams can focus on decisions that actually change outcomes."
            />
            <div className="mt-10 grid gap-10 lg:grid-cols-3">
              {[
                {
                  icon: Layers3,
                  title: "Structured delivery",
                  description:
                    "Roadmaps become clearer when scope, release priorities, and operational constraints are handled together.",
                },
                {
                  icon: Sparkles,
                  title: "Cross-functional thinking",
                  description:
                    "We connect product, growth, design, and technical execution instead of letting each stream drift in isolation.",
                },
                {
                  icon: Globe2,
                  title: "Global working rhythm",
                  description:
                    "With teams anchored in India and the USA, we support international delivery cadence without losing responsiveness.",
                },
              ].map((item) => (
                <div key={item.title} className="space-y-4">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-[var(--color-primary-600)] shadow-card">
                    <item.icon className="h-6 w-6" />
                  </div>
                  <h3 className="font-display text-2xl font-semibold text-[var(--color-neutral-950)]">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-7 text-[var(--color-neutral-600)]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {visibility.caseStudies ? (
        <section className="bg-white">
          <div className="container-shell py-20">
            <SectionHeading
              label="Featured Case Studies"
              title="A few examples of execution under real-world constraints"
              description="Featured work that shows how product, growth, and technical decisions translated into practical delivery outcomes."
            />
            <div className="mt-10 grid gap-6 lg:grid-cols-3">
              {caseStudies.map((caseStudy) => (
                <CaseStudyCard
                  key={caseStudy.id}
                  title={caseStudy.title}
                  description={caseStudy.description || "A delivery story from the AlphaGate portfolio."}
                  href={`/case-studies/${caseStudy.slug}`}
                  image={caseStudy.featuredImage}
                  category={caseStudy.industry}
                  metric={caseStudy.metric}
                />
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {visibility.stats ? (
        <section className="bg-[var(--color-neutral-900)] py-16">
          <div className="container-shell grid gap-10 md:grid-cols-2 xl:grid-cols-4">
            {homeFallbackStats.map((stat) => (
              <StatCounter key={stat.label} value={stat.value} suffix={stat.suffix} label={stat.label} />
            ))}
          </div>
        </section>
      ) : null}

      {visibility.testimonials ? (
        <section className="bg-[var(--color-neutral-50)]">
          <div className="container-shell py-20">
            <SectionHeading
              label="Testimonials"
              title="What teams say after the work begins to click"
              description="A look at the kind of operational clarity and delivery confidence clients tend to notice most."
            />
            <div className="mt-10 grid gap-8 lg:grid-cols-3">
              {homeTestimonials.map((item) => (
                <TestimonialCard
                  key={item.id}
                  quote={item.quote}
                  authorName={item.authorName}
                  authorRole={item.authorRole}
                  authorCompany={item.authorCompany}
                  authorAvatar={item.authorAvatar}
                  rating={item.rating}
                />
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {visibility.globalPresence ? (
        <section className="bg-white">
          <div className="container-shell py-20">
            <SectionHeading
              label="Global Presence"
              title="Two anchors. One delivery standard."
              description="AlphaGate works across India and the USA, giving clients both strategic continuity and responsive execution coverage."
            />
            <div className="mt-10 grid gap-6 lg:grid-cols-2">
              {siteConfig.offices.map((office, index) => (
                <div key={office.label} className="rounded-[32px] border border-[var(--color-neutral-200)] bg-[var(--color-neutral-50)] p-8">
                  <p className="text-sm uppercase tracking-[0.18em] text-[var(--color-primary-600)]">
                    {office.label}
                  </p>
                  <h3 className="mt-4 font-display text-3xl font-semibold text-[var(--color-neutral-950)]">
                    {office.city}
                  </h3>
                  <p className="mt-4 max-w-md text-base leading-7 text-[var(--color-neutral-600)]">
                    {office.address}
                  </p>
                  <div className="mt-8 relative aspect-[16/9] overflow-hidden rounded-[28px] bg-[var(--color-neutral-950)]">
                    <Image
                      src={index === 0 ? "/images/demo/blockchain-infrastructure.svg" : "/images/demo/growth-command-center.svg"}
                      alt={office.city}
                      fill
                      sizes="(min-width: 1024px) 540px, 100vw"
                      className="object-cover opacity-85"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {visibility.blogPosts ? (
        <section className="bg-[var(--color-neutral-50)]">
          <div className="container-shell py-20">
            <SectionHeading
              label="Latest Blog Posts"
              title="Thinking from the product, growth, and technical front line"
              description="Recent notes from the AlphaGate team around delivery systems, digital growth, and modern product execution."
            />
            <div className="mt-10 grid gap-6 lg:grid-cols-3">
              {latestPosts.map((post) => (
                <ArticlePreviewCard
                  key={post.id}
                  title={post.title}
                  slug={post.slug}
                  excerpt={post.excerpt}
                  image={post.featuredImage}
                  category={post.category?.name}
                  publishedAt={post.publishedAt}
                  author={post.author.name}
                />
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {visibility.cta ? (
        <section className="bg-[linear-gradient(135deg,#0c1452_0%,#182a8f_52%,#0f172a_100%)] text-white">
          <div className="container-shell py-20">
            <div className="max-w-4xl">
              <p className="section-label text-[var(--color-accent-400)]">Final CTA</p>
              <h2 className="mt-4 font-display text-[2.5rem] font-semibold leading-[1.02] tracking-[-0.04em] md:text-[4.2rem]">
                Ready to build something great?
              </h2>
              <p className="mt-5 max-w-2xl text-lg leading-8 text-[var(--color-neutral-300)]">
                Free consultation. Clear next steps. Fast response from a team that understands both product ambition and delivery reality.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button href="/contact" size="lg" iconRight={ArrowRight}>
                  Get Free Consultation
                </Button>
                <Button href="/services" size="lg" variant="outline" className="border-white/15 bg-transparent text-white hover:bg-white/10">
                  View Our Services
                </Button>
              </div>
            </div>
          </div>
        </section>
      ) : null}
    </>
  );
}
