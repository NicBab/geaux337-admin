"use client";
import Link from "next/link";
import { ArrowRight, Building2 } from "lucide-react";
import { MetricCard } from "@/components/ui/MetricCard";
import { Card } from "@/components/ui/Card";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { useOrganizerCatalog } from "../hooks/useOrganizerCatalog";
export function OrganizerOverview() {
  const { records, unavailable } = useOrganizerCatalog();
  const active = records.filter((r) => r.status === "active").length;
  return (
    <MetricCard
      label="Organizers"
      value={unavailable ? null : records.length}
      icon={Building2}
      iconClass="bg-cat-arts/10 text-cat-arts"
      caption={
        unavailable
          ? "Not connected"
          : `${active} active organizers · sample catalog`
      }
    />
  );
}
export function OrganizerReviewQueue() {
  const { records, unavailable } = useOrganizerCatalog();
  const pending = records.filter((r) => r.status === "pending");
  return (
    <Card className="overflow-hidden">
      <SectionHeading
        title="Organizer approvals"
        description={
          unavailable
            ? "Organizer data not connected"
            : `${pending.length} awaiting approval`
        }
        action={
          <Link
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand"
            href="/organizers"
          >
            All organizers <ArrowRight className="size-4" />
          </Link>
        }
      />
      <div className="divide-y divide-border border-t border-border">
        {pending.length ? (
          pending.map((r) => (
            <Link
              key={r.id}
              href={`/organizers/${r.id}`}
              className="flex items-center gap-3 px-5 py-3.5 hover:bg-muted/40"
            >
              <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-brand-soft text-brand">
                <Building2 className="size-5" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold">{r.name}</p>
                <p className="text-xs text-muted-foreground">{r.city}</p>
              </div>
              <ArrowRight className="size-4 shrink-0 text-muted-foreground" />
            </Link>
          ))
        ) : (
          <p className="p-5 text-sm text-muted-foreground">
            {unavailable
              ? "No data available"
              : "No registrations awaiting review"}
          </p>
        )}
      </div>
    </Card>
  );
}
