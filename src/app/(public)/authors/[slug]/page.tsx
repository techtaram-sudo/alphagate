import { notFound } from "next/navigation";

import { RichTextRenderer } from "@/components/admin/ui/RichTextRenderer";
import { ArticlePreviewCard } from "@/components/public/ui/ArticlePreviewCard";
import { SectionHeading } from "@/components/public/ui/SectionHeading";
import { JsonLd } from "@/components/shared/JsonLd";
import { personSchema } from "@/lib/seo";
import { prisma } from "@/lib/db";

export const dynamic = "force-dynamic";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export default async function AuthorPage({ params }: PageProps) {
  const { slug } = await params;
  const author = await prisma.author.findFirst({
    where: { slug, deletedAt: null, isActive: true },
    include: {
      posts: {
        where: { deletedAt: null, status: "PUBLISHED" },
        orderBy: { publishedAt: "desc" },
        include: { category: { select: { name: true } } },
      },
    },
  });

  if (!author) {
    notFound();
  }

  return (
    <div className="bg-white">
      <JsonLd data={personSchema(author)} />
      <section className="bg-[var(--color-neutral-50)]">
        <div className="container-shell py-20">
          <SectionHeading
            label="Author"
            title={author.name}
            description={author.bio || author.role || "Perspective from the AlphaGate team."}
          />
          <div className="mt-6 flex flex-wrap gap-3">
            {author.expertise.map((item) => (
              <span key={item} className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-[var(--color-primary-700)] shadow-card">
                {item}
              </span>
            ))}
          </div>
          <RichTextRenderer content={author.bioRich || author.bio} className="mt-8 max-w-3xl" />
        </div>
      </section>
      <section className="container-shell py-20">
        <SectionHeading
          label="Published Posts"
          title="Articles and notes from this author"
          description="A running collection of published ideas, delivery lessons, and strategic perspectives."
        />
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {author.posts.map((post) => (
            <ArticlePreviewCard
              key={post.id}
              title={post.title}
              slug={post.slug}
              excerpt={post.excerpt}
              image={post.featuredImage}
              category={post.category?.name}
              publishedAt={post.publishedAt}
              author={author.name}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
