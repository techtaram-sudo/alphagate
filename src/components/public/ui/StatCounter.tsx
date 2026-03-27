import { CountUp } from "@/components/public/animations/CountUp";

export function StatCounter({
  value,
  suffix,
  label,
}: {
  value: number;
  suffix?: string;
  label: string;
}) {
  return (
    <div className="space-y-3">
      <p className="font-display text-4xl font-semibold text-white md:text-5xl">
        <CountUp value={value} suffix={suffix} />
      </p>
      <p className="text-sm uppercase tracking-[0.18em] text-[var(--color-neutral-400)]">
        {label}
      </p>
    </div>
  );
}
