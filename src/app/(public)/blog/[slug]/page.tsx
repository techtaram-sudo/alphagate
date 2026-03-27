import Link from "next/link";
import { notFound } from "next/navigation";

import { RichTextRenderer } from "@/components/admin/ui/RichTextRenderer";
import { Breadcrumb } from "@/components/public/layout/Breadcrumb";
import { Accordion } from "@/components/public/ui/Accordion";
import { ArticlePreviewCard } from "@/components/public/ui/ArticlePreviewCard";
import { JsonLd } from "@/components/shared/JsonLd";
import { articleSchema, breadcrumbSchema } from "@/lib/seo";
import { prisma } from "@/lib/db";
import { readingTimeFromHtml } from "@/lib/public-content";
import { formatDate } from "@/lib/utils";

export const dynamic = "force-dynamic";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;

  const post = await prisma.post.findFirst({
    where: { slug, deletedAt: null, status: "PUBLISHED" },
    include: {
      author: true,
      category: true,
    },
  });

  if (!post) {
    notFound();
  }

  const relatedPosts = await prisma.post.findMany({
    where: {
      deletedAt: null,
      status: "PUBLISHED",
      id: { not: post.id },
      ...(post.categoryId ? { categoryId: post.categoryId } : {}),
    },
    include: {
      author: { select: { name: true } },
      category: { select: { name: true } },
    },
    orderBy: { publishedAt: "desc" },
    take: 3,
  });

  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Blog", href: "/blog" },
    { label: post.title },
  ];
  const readingTime = post.readTime || readingTimeFromHtml(post.content);

  return (
    <div className="bg-white">
      <JsonLd
        data={articleSchema({
          title: post.title,
          slug: post.slug,
          excerpt: post.excerpt,
          publishedAt: post.publishedAt,
          updatedAt: post.updatedAt,
          featuredImage: post.featuredImage,
          author: { name: post.author.name, slug: post.author.slug },
        })}
      />
      <JsonLd data={breadcrumbSchema(breadcrumbs)} />

      <section className="bg-[var(--color-neutral-50)]">
        <div className="container-shell py-16">
          <Breadcrumb items={breadcrumbs} />
          <div className="mt-8 max-w-4xl">
            <p className="section-label text-[var(--color-primary-600)]">
              {post.category?.name || "Blog"}
            </p>
            <h1 className="mt-4 font-display text-[3rem] font-semibold leading-[0.98] tracking-[-0.05em] text-[var(--color-neutral-950)] md:text-[4.8rem]">
              {post.title}
            </h1>
            <p className="mt-5 text-lg leading-8 text-[var(--color-neutral-600)]">
              {post.excerpt}
            </p>
            <div className="mt-6 flex flex-wrap gap-4 text-sm text-[var(--color-neutral-500)]">
              <span>By {post.author.name}</span>
              <span>{post.publishedAt ? formatDate(post.publishedAt) : "Recently published"}</span>
              <span>{readingTime} min read</span>
            </div>
          </div>
        </div>
      </section>

      <section className="container-shell py-20">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,0.7fr)_minmax(280px,0.3fr)]">
          <article>
            <RichTextRenderer content={post.content} className="max-w-none" />
          </article>
          <aside className="space-y-6 lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-[28px] bg-[var(--color-neutral-950)] p-6 text-white">
              <p className="text-sm uppercase tracking-[0.18em] text-[var(--color-accent-400)]">
                Author
              </p>
              <h2 className="mt-4 font-display text-2xl font-semibold">{post.author.name}</h2>
              <p className="mt-2 text-sm text-[var(--color-neutral-300)]">{post.author.role}</p>
              <p className="mt-4 text-sm leading-7 text-[var(--color-neutral-300)]">
                {post.author.bio || "Perspective from the AlphaGate team on delivery, growth, and digital systems."}
              </p>
              <Link href={`/authors/${post.author.slug}`} className="mt-5 inline-block text-sm font-semibold text-[var(--color-accent-400)]">
                View author profile
              </Link>
            </div>
            <Accordion
              items={[
                {
                  title: "What kind of insight lives here?",
                  content:
                    "AlphaGate publishes practical notes on digital delivery, product systems, blockchain execution, SEO, AI workflows, and growth operations.",
                },
                {
                  title: "Why this article format?",
                  content:
                    "We keep the content long-form when a topic needs more depth, but structure it around practical takeaways instead of generic commentary.",
                },
              ]}
            />
          </aside>
        </div>
      </section>

      {relatedPosts.length > 0 ? (
        <section className="bg-[var(--color-neutral-50)]">
          <div className="container-shell py-20">
            <div className="max-w-3xl">
              <p className="section-label text-[var(--color-primary-600)]">Related Posts</p>
              <h2 className="mt-4 font-display text-[2.4rem] font-semibold tracking-[-0.04em] text-[var(--color-neutral-950)]">
                More reading in the same lane
              </h2>
            </div>
            <div className="mt-10 grid gap-6 lg:grid-cols-3">
              {relatedPosts.map((item) => (
                <ArticlePreviewCard
                  key={item.id}
                  title={item.title}
                  slug={item.slug}
                  excerpt={item.excerpt}
                  image={item.featuredImage}
                  category={item.category?.name}
                  publishedAt={item.publishedAt}
                  author={item.author.name}
                />
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </div>
  );
}
