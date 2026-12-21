"use client";
import Link from "next/link";
import { ArrowRight, Building2 } from "lucide-react";
import { MetricCard } from "@/components/ui/MetricCard";
import { Card } from "@/components/ui/Card";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { useApplications } from "../hooks/useApplications";
export function LiveOrganizerMetric() {
  const { active, error } = useApplications();
  return (
    <MetricCard
      label="Organizers"
      value={active ?? null}
      icon={Building2}
      caption={error ? "Unavailable" : "Activated organizer accounts"}
    />
  );
}
export function LiveOrganizerQueue() {
  const {
    records,
    error,
    pending: pendingCount,
  } = useApplications({ status: "PENDING" });
  const pending = records?.filter((r) => r.status === "PENDING");
  return (
    <Card className="overflow-hidden">
      <SectionHeading
        title="Organizer approvals"
        description={
          error ??
          (pending
            ? (pendingCount ?? pending.length) + " awaiting approval"
            : "Loading applications…")
        }
        action={
          <Link className="text-xs font-semibold text-brand" href="/organizers">
            View all
          </Link>
        }
      />
      <div className="divide-y divide-border">
        {pending?.slice(0, 5).map((r) => (
          <Link
            key={r.id}
            href={"/organizers/" + r.id}
            className="flex items-center gap-3 px-5 py-3.5 hover:bg-muted/40"
          >
            <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-brand-soft text-brand">
              <Building2 className="size-5" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold">{r.organization}</p>
              <p className="truncate text-xs text-muted-foreground">
                {r.eventFocus}
              </p>
            </div>
            <ArrowRight className="size-4 text-muted-foreground" />
          </Link>
        ))}
        {pending?.length === 0 && (
          <p className="p-5 text-sm text-muted-foreground">
            No registrations awaiting review
          </p>
        )}
      </div>
    </Card>
  );
}
