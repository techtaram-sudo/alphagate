import Link from "next/link";

import { CaseStudyCard } from "@/components/public/ui/CaseStudyCard";
import { SectionHeading } from "@/components/public/ui/SectionHeading";
import { prisma } from "@/lib/db";

export const dynamic = "force-dynamic";

type PageProps = {
  searchParams: Promise<{ category?: string; page?: string }>;
};

export default async function CaseStudiesPage({ searchParams }: PageProps) {
  const { category, page = "1" } = await searchParams;
  const currentPage = Number.parseInt(page, 10) || 1;
  const take = 6;
  const where = {
    deletedAt: null,
    status: "PUBLISHED" as const,
    ...(category
      ? {
          category: {
            slug: category,
          },
        }
      : {}),
  };

  const [caseStudies, total, categories] = await Promise.all([
    prisma.caseStudy.findMany({
      where,
      include: {
        category: { select: { name: true, slug: true } },
      },
      orderBy: [{ isFeatured: "desc" }, { updatedAt: "desc" }],
      take,
      skip: (currentPage - 1) * take,
    }),
    prisma.caseStudy.count({ where }),
    prisma.category.findMany({ orderBy: { name: "asc" } }),
  ]);

  const totalPages = Math.max(1, Math.ceil(total / take));

  return (
    <div className="bg-white">
      <section className="bg-[var(--color-neutral-50)]">
        <div className="container-shell py-20">
          <SectionHeading
            label="Case Studies"
            title="Examples of product, launch, and growth work in motion"
            description="Selected delivery stories showing how AlphaGate translates strategy into systems, releases, and measurable outcomes."
          />
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/case-studies"
              className={`rounded-full px-4 py-2 text-sm font-semibold ${!category ? "bg-[var(--color-primary-600)] text-white" : "bg-white text-[var(--color-neutral-700)] shadow-card"}`}
            >
              All
            </Link>
            {categories.map((item) => (
              <Link
                key={item.id}
                href={`/case-studies?category=${item.slug}`}
                className={`rounded-full px-4 py-2 text-sm font-semibold ${
                  category === item.slug
                    ? "bg-[var(--color-primary-600)] text-white"
                    : "bg-white text-[var(--color-neutral-700)] shadow-card"
                }`}
              >
                {item.name}
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section className="container-shell py-20">
        <div className="grid gap-6 lg:grid-cols-3">
          {caseStudies.map((caseStudy) => (
            <CaseStudyCard
              key={caseStudy.id}
              title={caseStudy.title}
              description={caseStudy.description || "A case study from the AlphaGate delivery portfolio."}
              href={`/case-studies/${caseStudy.slug}`}
              image={caseStudy.featuredImage}
              category={caseStudy.category?.name}
              metric={caseStudy.metric}
            />
          ))}
        </div>
        {totalPages > 1 ? (
          <div className="mt-10 flex items-center gap-3">
            {Array.from({ length: totalPages }).map((_, index) => (
              <Link
                key={index}
                href={`/case-studies?page=${index + 1}${category ? `&category=${category}` : ""}`}
                className={`rounded-full px-4 py-2 text-sm font-semibold ${
                  currentPage === index + 1
                    ? "bg-[var(--color-primary-600)] text-white"
                    : "bg-[var(--color-neutral-100)] text-[var(--color-neutral-700)]"
                }`}
              >
                {index + 1}
              </Link>
            ))}
          </div>
        ) : null}
      </section>
    </div>
  );
}
