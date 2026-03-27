import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function CaseStudyCard({
  title,
  description,
  href,
  image,
  category,
  metric,
}: {
  title: string;
  description: string;
  href: string;
  image?: string | null;
  category?: string | null;
  metric?: string | null;
}) {
  return (
    <Link
      href={href}
      className="group block overflow-hidden rounded-[28px] bg-[var(--color-neutral-950)] text-white shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover"
    >
      <div className="relative aspect-[16/10] overflow-hidden">
        <Image
          src={image || "/images/demo/blockchain-infrastructure.svg"}
          alt={title}
          fill
          sizes="(min-width: 1280px) 380px, (min-width: 768px) 50vw, 100vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[rgba(2,6,23,0.92)] via-[rgba(2,6,23,0.24)] to-transparent" />
        {category ? (
          <span className="absolute left-5 top-5 rounded-full bg-white/12 px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-white backdrop-blur">
            {category}
          </span>
        ) : null}
      </div>
      <div className="space-y-4 px-6 py-6">
        <div className="flex items-start justify-between gap-4">
          <h3 className="font-display text-2xl font-semibold leading-tight">{title}</h3>
          <ArrowUpRight className="mt-1 h-5 w-5 shrink-0 text-[var(--color-accent-400)] transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
        </div>
        <p className="text-sm leading-7 text-[var(--color-neutral-300)]">{description}</p>
        {metric ? (
          <p className="text-sm font-semibold text-[var(--color-accent-400)]">{metric}</p>
        ) : null}
      </div>
    </Link>
  );
}
