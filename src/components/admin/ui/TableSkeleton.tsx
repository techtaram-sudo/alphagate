import { Skeleton } from "@/components/ui/skeleton";

export function TableSkeleton({
  rows = 6,
  cols = 5,
}: {
  rows?: number;
  cols?: number;
}) {
  return (
    <div className="admin-panel space-y-3 rounded-[24px] p-4">
      {Array.from({ length: rows }).map((_, rowIndex) => (
        <div key={rowIndex} className="flex items-center gap-4 py-2">
          {Array.from({ length: cols }).map((__, colIndex) => (
            <Skeleton
              key={colIndex}
              className="h-4 rounded-full bg-[var(--admin-bg-elevated)]"
              style={{ width: colIndex === 0 ? "32%" : `${58 / cols}%` }}
            />
          ))}
        </div>
      ))}
    </div>
  );
}
