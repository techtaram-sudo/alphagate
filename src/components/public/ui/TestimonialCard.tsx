import Image from "next/image";
import { Quote, Star } from "lucide-react";

export function TestimonialCard({
  quote,
  authorName,
  authorRole,
  authorCompany,
  authorAvatar,
  rating,
}: {
  quote: string;
  authorName: string;
  authorRole?: string | null;
  authorCompany?: string | null;
  authorAvatar?: string | null;
  rating?: number | null;
}) {
  return (
    <div className="space-y-6 border-t border-[var(--color-neutral-200)] py-6">
      <Quote className="h-14 w-14 text-[var(--color-primary-200)]" />
      <p className="text-lg leading-8 text-[var(--color-neutral-700)] italic">
        &ldquo;{quote}&rdquo;
      </p>
      {rating ? (
        <div className="flex gap-1 text-[var(--color-warning)]">
          {Array.from({ length: rating }).map((_, index) => (
            <Star key={index} className="h-4 w-4 fill-current" />
          ))}
        </div>
      ) : null}
      <div className="flex items-center gap-4">
        <div className="relative h-12 w-12 overflow-hidden rounded-full bg-[var(--color-neutral-100)]">
          {authorAvatar ? (
            <Image
              src={authorAvatar}
              alt={authorName}
              fill
              sizes="48px"
              className="object-cover"
            />
          ) : null}
        </div>
        <div>
          <p className="font-semibold text-[var(--color-neutral-950)]">{authorName}</p>
          <p className="text-sm text-[var(--color-neutral-500)]">
            {[authorRole, authorCompany].filter(Boolean).join(", ")}
          </p>
        </div>
      </div>
    </div>
  );
}
