import Image from "next/image";

import { Accordion } from "@/components/public/ui/Accordion";
import { SectionHeading } from "@/components/public/ui/SectionHeading";
import { StatCounter } from "@/components/public/ui/StatCounter";
import { Button } from "@/components/public/ui/Button";
import { JsonLd } from "@/components/shared/JsonLd";
import { localBusinessSchema } from "@/lib/seo";
import { prisma } from "@/lib/db";
import { homeFallbackStats, siteConfig } from "@/lib/site";

export const dynamic = "force-dynamic";

export default async function AboutPage() {
  const team = await prisma.teamMember.findMany({
    where: { deletedAt: null, isActive: true },
    orderBy: { displayOrder: "asc" },
  });

  return (
    <div className="bg-white">
      <JsonLd data={localBusinessSchema()} />
      <section className="bg-[var(--color-neutral-50)]">
        <div className="container-shell py-20">
          <SectionHeading
            label="About AlphaGate"
            title="Built for teams that need shipping discipline, not just good intentions"
            description="AlphaGate combines strategy, technical execution, and growth systems so ambitious roadmaps can become stable products and launch-ready delivery."
          />
        </div>
      </section>
      <section className="container-shell py-20">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(320px,0.48fr)]">
          <div>
            <SectionHeading
              label="Story"
              title="A delivery-first studio with roots in India and the USA"
              description="We work best with teams that want clear tradeoffs, practical planning, and execution systems that can survive after the first launch."
            />
            <Accordion
              items={[
                {
                  title: "How we work",
                  content:
                    "We connect discovery, delivery, release readiness, and post-launch support so teams do not lose momentum between strategy and execution.",
                },
                {
                  title: "What clients use us for",
                  content:
                    "Blockchain products, Web3 campaigns, SEO and content systems, digital marketing programs, websites, mobile apps, AI workflows, and technical storytelling.",
                },
                {
                  title: "What we optimize for",
                  content:
                    "Operational clarity, shipping momentum, and delivery decisions that create durable long-term leverage instead of one-off project churn.",
                },
              ]}
            />
          </div>
          <div className="rounded-[32px] bg-[var(--color-neutral-950)] px-8 py-10 text-white">
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-1">
              {homeFallbackStats.map((item) => (
                <StatCounter key={item.label} value={item.value} suffix={item.suffix} label={item.label} />
              ))}
            </div>
          </div>
        </div>
      </section>
      <section className="bg-[var(--color-neutral-50)]">
        <div className="container-shell py-20">
          <SectionHeading
            label="Leadership & Team"
            title="The people shaping the work"
            description="A mix of product, delivery, growth, and technical perspectives behind the AlphaGate operating model."
          />
          <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {team.map((member) => (
              <div key={member.id} className="overflow-hidden rounded-[28px] bg-white shadow-card">
                <div className="relative aspect-[4/3] bg-[var(--color-neutral-100)]">
                  {member.photo ? (
                    <Image
                      src={member.photo}
                      alt={member.name}
                      fill
                      sizes="(min-width: 1280px) 360px, (min-width: 768px) 50vw, 100vw"
                      className="object-cover"
                    />
                  ) : null}
                </div>
                <div className="p-6">
                  <h3 className="font-display text-2xl font-semibold text-[var(--color-neutral-950)]">
                    {member.name}
                  </h3>
                  <p className="mt-2 text-sm font-semibold uppercase tracking-[0.16em] text-[var(--color-primary-600)]">
                    {member.role}
                  </p>
                  <p className="mt-4 text-sm leading-7 text-[var(--color-neutral-600)]">
                    {member.bio}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="container-shell py-20">
        <SectionHeading
          label="Offices"
          title="Teams anchored in two working contexts"
          description="The company operates across India and the USA, giving clients both responsive collaboration and broad delivery coverage."
        />
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {siteConfig.offices.map((office) => (
            <div key={office.label} className="rounded-[32px] border border-[var(--color-neutral-200)] p-8">
              <p className="text-sm uppercase tracking-[0.18em] text-[var(--color-primary-600)]">
                {office.label}
              </p>
              <h3 className="mt-4 font-display text-3xl font-semibold text-[var(--color-neutral-950)]">
                {office.city}
              </h3>
              <p className="mt-4 max-w-md text-base leading-7 text-[var(--color-neutral-600)]">
                {office.address}
              </p>
            </div>
          ))}
        </div>
        <div className="mt-10">
          <Button href="/contact" size="lg">
            Talk to AlphaGate
          </Button>
        </div>
      </section>
    </div>
  );
}
