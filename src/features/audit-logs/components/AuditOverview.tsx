import Link from "next/link";
import { ArrowRight, ScrollText } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { formatDate, formatTime } from "@/lib/dates";
import type { DevelopmentCatalog } from "@/lib/development-catalog";
import type { AuditEntry } from "../audit-logs.types";
import { StatusBadge } from "@/components/ui/StatusBadge";
export function AuditOverview({
  catalog,
}: {
  catalog: DevelopmentCatalog<AuditEntry>;
}) {
  return (
    <Card className="overflow-hidden">
      <SectionHeading
        title="Recent platform activity"
        description={
          catalog.unavailable
            ? "Audit history not connected"
            : "Sample historical audit entries"
        }
        action={
          <Link
            href="/audit-logs"
            className="flex items-center gap-2 text-xs font-semibold text-brand"
          >
            Audit logs <ArrowRight className="size-4" />
          </Link>
        }
      />
      <div className="divide-y divide-border border-t border-border">
        {catalog.records.length ? (
          catalog.records.slice(0, 4).map((r) => (
            <div
              key={r.id}
              className="flex flex-wrap items-center gap-3 px-5 py-3.5"
            >
              <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-muted text-muted-foreground">
                <ScrollText className="size-4" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold">{r.action}</p>
                <p className="truncate text-xs text-muted-foreground">
                  {r.resource} · {r.actor}
                </p>
              </div>
              <StatusBadge
                label={r.outcome === "success" ? "Success" : "Denied"}
                tone={r.outcome === "success" ? "positive" : "negative"}
              />
              <span className="whitespace-nowrap text-xs text-muted-foreground">
                {formatDate(r.timestamp)} · {formatTime(r.timestamp)}
              </span>
            </div>
          ))
        ) : (
          <p className="p-5 text-sm text-muted-foreground">
            No audit data available
          </p>
        )}
      </div>
    </Card>
  );
}
