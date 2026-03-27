import { Badge } from "@/components/ui/badge";
import { cn, titleCase } from "@/lib/utils";

const statusStyles: Record<string, string> = {
  PUBLISHED:
    "border-emerald-400/20 bg-emerald-500/10 text-emerald-200 hover:bg-emerald-500/10",
  DRAFT:
    "border-amber-400/20 bg-amber-500/10 text-amber-200 hover:bg-amber-500/10",
  ARCHIVED:
    "border-slate-400/20 bg-slate-500/10 text-slate-200 hover:bg-slate-500/10",
  OPEN: "border-emerald-400/20 bg-emerald-500/10 text-emerald-200 hover:bg-emerald-500/10",
  CLOSED:
    "border-rose-400/20 bg-rose-500/10 text-rose-200 hover:bg-rose-500/10",
  ACTIVE:
    "border-sky-400/20 bg-sky-500/10 text-sky-200 hover:bg-sky-500/10",
  INACTIVE:
    "border-slate-400/20 bg-slate-500/10 text-slate-200 hover:bg-slate-500/10",
};

export function StatusBadge({ status }: { status: string }) {
  return (
    <Badge
      variant="outline"
      className={cn(
        "rounded-full border px-2.5 py-1 text-[11px] font-medium uppercase tracking-[0.08em]",
        statusStyles[status] ??
          "border-white/10 bg-white/5 text-[var(--admin-text-secondary)]",
      )}
    >
      {titleCase(status)}
    </Badge>
  );
}
