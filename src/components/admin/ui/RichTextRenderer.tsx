import { cn } from "@/lib/utils";

export function RichTextRenderer({
  content,
  className,
  dark = false,
}: {
  content?: string | null;
  className?: string;
  dark?: boolean;
}) {
  if (!content) {
    return null;
  }

  return (
    <div
      className={cn(
        "cms-richtext prose max-w-none prose-headings:font-display prose-img:rounded-[24px]",
        dark
          ? "prose-invert prose-p:text-[var(--color-neutral-300)] prose-li:text-[var(--color-neutral-300)]"
          : "prose-slate prose-p:text-[var(--color-neutral-700)] prose-li:text-[var(--color-neutral-700)]",
        className,
      )}
      dangerouslySetInnerHTML={{ __html: content }}
    />
  );
}
