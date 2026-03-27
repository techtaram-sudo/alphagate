export function TechStackGrid({
  groups,
}: {
  groups: Array<{ category: string; items: string[] }>;
}) {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      {groups.map((group) => (
        <div key={group.category} className="space-y-4">
          <h3 className="font-display text-xl font-semibold text-[var(--color-neutral-950)]">
            {group.category}
          </h3>
          <div className="flex flex-wrap gap-3">
            {group.items.map((item) => (
              <span
                key={`${group.category}-${item}`}
                className="rounded-lg border border-[var(--color-neutral-200)] bg-[var(--color-neutral-100)] px-4 py-2 text-sm font-medium text-[var(--color-neutral-700)] transition-colors hover:bg-[var(--color-primary-50)]"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
