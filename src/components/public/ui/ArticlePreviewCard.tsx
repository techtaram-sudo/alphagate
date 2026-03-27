import Image from "next/image";
import Link from "next/link";

import { formatDate } from "@/lib/utils";

export function ArticlePreviewCard({
  title,
  slug,
  excerpt,
  image,
  category,
  publishedAt,
  author,
}: {
  title: string;
  slug: string;
  excerpt?: string | null;
  image?: string | null;
  category?: string | null;
  publishedAt?: Date | null;
  author?: string | null;
}) {
  return (
    <Link href={`/blog/${slug}`} className="group overflow-hidden rounded-[28px] bg-white shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover">
      <div className="relative aspect-[16/10] overflow-hidden bg-[var(--color-neutral-100)]">
        <Image
          src={image || "/images/demo/ai-ops-workflow.svg"}
          alt={title}
          fill
          sizes="(min-width: 1280px) 380px, (min-width: 768px) 50vw, 100vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="space-y-3 p-6">
        <div className="flex flex-wrap items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--color-primary-600)]">
          <span>{category || "Insights"}</span>
          <span className="text-[var(--color-neutral-400)]">•</span>
          <span>{publishedAt ? formatDate(publishedAt) : "Fresh perspective"}</span>
        </div>
        <h3 className="font-display text-2xl font-semibold leading-tight text-[var(--color-neutral-950)]">
          {title}
        </h3>
        <p className="text-sm leading-7 text-[var(--color-neutral-600)]">
          {excerpt || "A practical perspective from the AlphaGate team on delivery, growth, and product decisions."}
        </p>
        {author ? (
          <p className="text-sm font-medium text-[var(--color-neutral-500)]">By {author}</p>
        ) : null}
      </div>
    </Link>
  );
}
