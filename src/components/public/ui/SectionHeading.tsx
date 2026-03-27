import { cn } from "@/lib/utils";

export function SectionHeading({
  label,
  title,
  description,
  align = "left",
  dark = false,
}: {
  label?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  dark?: boolean;
}) {
  return (
    <div className={cn("max-w-3xl", align === "center" && "mx-auto text-center")}>
      {label ? (
        <p
          className={cn(
            "section-label",
            dark ? "text-[var(--color-accent-400)]" : "text-[var(--color-primary-600)]",
            align === "center" && "justify-center",
          )}
        >
          {label}
        </p>
      ) : null}
      <h2
        className={cn(
          "mt-4 font-display text-[2rem] font-semibold leading-[1.08] tracking-[-0.03em] md:text-[3rem]",
          dark ? "text-white" : "text-[var(--color-neutral-950)]",
        )}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={cn(
            "mt-4 max-w-2xl text-base leading-7 md:text-lg",
            dark ? "text-[var(--color-neutral-300)]" : "text-[var(--color-neutral-600)]",
            align === "center" && "mx-auto",
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
