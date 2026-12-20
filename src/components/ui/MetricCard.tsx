import type { LucideIcon } from "lucide-react";
import { Card } from "./Card";
export function MetricCard({
  label,
  value,
  icon: Icon,
  caption,
  iconClass = "bg-brand-soft text-brand",
}: {
  label: string;
  value: number | string | null;
  icon: LucideIcon;
  caption?: string;
  iconClass?: string;
}) {
  return (
    <Card className="p-4 sm:p-5">
      <div className="flex items-start justify-between gap-2">
        <p className="pt-1 text-xs font-medium leading-relaxed text-muted-foreground sm:text-[13px]">
          {label}
        </p>
        <span
          className={`grid size-9 shrink-0 place-items-center rounded-xl ${iconClass}`}
        >
          <Icon className="size-[18px]" />
        </span>
      </div>
      <p className="mt-3 text-2xl font-semibold tracking-[-0.05em] tabular sm:text-[32px]">
        {value === null
          ? "—"
          : typeof value === "number"
            ? value.toLocaleString("en-US")
            : value}
      </p>
      {caption && (
        <p className="mt-1 text-[11px] text-muted-foreground">{caption}</p>
      )}
    </Card>
  );
}
