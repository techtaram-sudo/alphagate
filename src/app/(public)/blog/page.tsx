import Link from "next/link";

import { ArticlePreviewCard } from "@/components/public/ui/ArticlePreviewCard";
import { SectionHeading } from "@/components/public/ui/SectionHeading";
import { prisma } from "@/lib/db";

export const dynamic = "force-dynamic";

type PageProps = {
  searchParams: Promise<{ category?: string; page?: string }>;
};

export default async function BlogPage({ searchParams }: PageProps) {
  const { category, page = "1" } = await searchParams;
  const currentPage = Number.parseInt(page, 10) || 1;
  const take = 9;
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

  const [posts, total, categories] = await Promise.all([
    prisma.post.findMany({
      where,
      orderBy: { publishedAt: "desc" },
      take,
      skip: (currentPage - 1) * take,
      include: {
        author: { select: { name: true } },
        category: { select: { name: true, slug: true } },
      },
    }),
    prisma.post.count({ where }),
    prisma.category.findMany({
      where: { posts: { some: { deletedAt: null, status: "PUBLISHED" } } },
      orderBy: { name: "asc" },
    }),
  ]);

  const totalPages = Math.max(1, Math.ceil(total / take));

  return (
    <div className="bg-white">
      <section className="bg-[var(--color-neutral-50)]">
        <div className="container-shell py-20">
          <SectionHeading
            label="Blog"
            title="Notes on product, growth, blockchain, AI, and execution"
            description="A running stream of practical ideas from the AlphaGate team around shipping work, improving systems, and building durable digital momentum."
          />
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/blog"
              className={`rounded-full px-4 py-2 text-sm font-semibold ${!category ? "bg-[var(--color-primary-600)] text-white" : "bg-white text-[var(--color-neutral-700)] shadow-card"}`}
            >
              All
            </Link>
            {categories.map((item) => (
              <Link
                key={item.id}
                href={`/blog?category=${item.slug}`}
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
          {posts.map((post) => (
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
        {totalPages > 1 ? (
          <div className="mt-10 flex items-center gap-3">
            {Array.from({ length: totalPages }).map((_, index) => (
              <Link
                key={index}
                href={`/blog?page=${index + 1}${category ? `&category=${category}` : ""}`}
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
