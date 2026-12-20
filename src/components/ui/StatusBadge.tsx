import { cn } from "@/lib/class-names";
export type StatusTone =
  "positive" | "warning" | "negative" | "neutral" | "brand";
const tones: Record<StatusTone, string> = {
  positive: "bg-bayou/10 text-bayou",
  warning: "bg-amber-500/10 text-amber-700 dark:text-amber-400",
  negative: "bg-red-500/10 text-red-700 dark:text-red-400",
  neutral: "bg-muted text-muted-foreground",
  brand: "bg-brand-soft text-brand",
};
export function StatusBadge({
  label,
  tone,
}: {
  label: string;
  tone: StatusTone;
}) {
  return (
    <span
      className={cn(
        "inline-flex w-fit items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 text-[11px] font-semibold",
        tones[tone],
      )}
    >
      <span className="size-1.5 rounded-full bg-current" />
      {label}
    </span>
  );
}
