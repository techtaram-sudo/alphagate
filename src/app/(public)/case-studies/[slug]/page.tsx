import { notFound } from "next/navigation";

import { RichTextRenderer } from "@/components/admin/ui/RichTextRenderer";
import { Breadcrumb } from "@/components/public/layout/Breadcrumb";
import { CaseStudyCard } from "@/components/public/ui/CaseStudyCard";
import { SectionHeading } from "@/components/public/ui/SectionHeading";
import { TestimonialCard } from "@/components/public/ui/TestimonialCard";
import { JsonLd } from "@/components/shared/JsonLd";
import { breadcrumbSchema } from "@/lib/seo";
import { prisma } from "@/lib/db";

export const dynamic = "force-dynamic";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export default async function CaseStudyDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const caseStudy = await prisma.caseStudy.findFirst({
    where: { slug, deletedAt: null, status: "PUBLISHED" },
    include: {
      category: true,
      service: true,
      testimonial: true,
    },
  });

  if (!caseStudy) {
    notFound();
  }

  const related = await prisma.caseStudy.findMany({
    where: {
      deletedAt: null,
      status: "PUBLISHED",
      id: { not: caseStudy.id },
      ...(caseStudy.categoryId ? { categoryId: caseStudy.categoryId } : {}),
    },
    take: 3,
    orderBy: { updatedAt: "desc" },
  });

  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Case Studies", href: "/case-studies" },
    { label: caseStudy.title },
  ];

  return (
    <div className="bg-white">
      <JsonLd data={breadcrumbSchema(breadcrumbs)} />
      <section className="bg-[var(--color-neutral-50)]">
        <div className="container-shell py-16">
          <Breadcrumb items={breadcrumbs} />
          <div className="mt-8 max-w-4xl">
            <p className="section-label text-[var(--color-primary-600)]">Case Study</p>
            <h1 className="mt-4 font-display text-[3rem] font-semibold leading-[0.98] tracking-[-0.05em] text-[var(--color-neutral-950)] md:text-[4.8rem]">
              {caseStudy.title}
            </h1>
            <p className="mt-5 text-lg leading-8 text-[var(--color-neutral-600)]">
              {caseStudy.description}
            </p>
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-4">
            {[caseStudy.clientName, caseStudy.industry, caseStudy.duration, caseStudy.metric]
              .filter(Boolean)
              .map((item, index) => (
                <div key={index} className="rounded-[24px] bg-white p-5 shadow-card">
                  <p className="text-sm text-[var(--color-neutral-600)]">{item}</p>
                </div>
              ))}
          </div>
        </div>
      </section>

      <section className="container-shell py-20">
        <div className="grid gap-12 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-12">
            <div>
              <SectionHeading title="Challenge" />
              <RichTextRenderer content={caseStudy.challenge || caseStudy.description} className="mt-6" />
            </div>
            <div>
              <SectionHeading title="Solution" />
              <RichTextRenderer content={caseStudy.solution} className="mt-6" />
            </div>
            <div>
              <SectionHeading title="Results" />
              <RichTextRenderer content={caseStudy.results} className="mt-6" />
            </div>
          </div>
          <div className="space-y-6">
            <div className="rounded-[28px] bg-[var(--color-neutral-950)] p-6 text-white">
              <p className="text-sm uppercase tracking-[0.18em] text-[var(--color-accent-400)]">
                Engagement Snapshot
              </p>
              <p className="mt-4 text-sm leading-7 text-[var(--color-neutral-300)]">
                Service: {caseStudy.service?.title || "Multi-disciplinary delivery"}
              </p>
              <p className="mt-2 text-sm leading-7 text-[var(--color-neutral-300)]">
                Category: {caseStudy.category?.name || "Strategic execution"}
              </p>
            </div>
            {caseStudy.testimonial ? (
              <TestimonialCard
                quote={caseStudy.testimonial.quote}
                authorName={caseStudy.testimonial.authorName}
                authorRole={caseStudy.testimonial.authorRole}
                authorCompany={caseStudy.testimonial.authorCompany}
                authorAvatar={caseStudy.testimonial.authorAvatar}
                rating={caseStudy.testimonial.rating}
              />
            ) : null}
          </div>
        </div>
      </section>

      {related.length > 0 ? (
        <section className="bg-[var(--color-neutral-50)]">
          <div className="container-shell py-20">
            <SectionHeading
              label="Related Work"
              title="Other delivery stories in a nearby lane"
              description="More examples from the AlphaGate portfolio for teams exploring adjacent execution challenges."
            />
            <div className="mt-10 grid gap-6 lg:grid-cols-3">
              {related.map((item) => (
                <CaseStudyCard
                  key={item.id}
                  title={item.title}
                  description={item.description || "A related case study from the AlphaGate portfolio."}
                  href={`/case-studies/${item.slug}`}
                  image={item.featuredImage}
                  metric={item.metric}
                />
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </div>
  );
}
