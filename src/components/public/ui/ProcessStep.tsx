export function ProcessStep({
  step,
  title,
  description,
}: {
  step: number;
  title: string;
  description: string;
}) {
  return (
    <div className="relative flex gap-4 md:block">
      <div className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[var(--color-primary-600)] font-display text-lg font-semibold text-white">
        {step}
      </div>
      <div className="md:mt-6">
        <h3 className="font-display text-xl font-semibold text-[var(--color-neutral-950)]">
          {title}
        </h3>
        <p className="mt-3 text-sm leading-7 text-[var(--color-neutral-600)]">
          {description}
        </p>
      </div>
    </div>
  );
}
