"use client";
import Link from "next/link";
import { ArrowRight, CalendarDays, Clock } from "lucide-react";
import { MetricCard } from "@/components/ui/MetricCard";
import { Card } from "@/components/ui/Card";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MediaImage } from "@/components/ui/MediaImage";
import { formatDate } from "@/lib/dates";
import { useEventCatalog } from "../hooks/useEventCatalog";
export function EventOverview() {
  const { records, unavailable } = useEventCatalog();
  const published = records.filter((r) => r.status === "published").length;
  const pending = records.filter((r) => r.status === "pending_review").length;
  return (
    <>
      <MetricCard
        label="Published events"
        value={unavailable ? null : published}
        icon={CalendarDays}
        iconClass="bg-bayou/10 text-bayou"
        caption={
          unavailable
            ? "Not connected"
            : `${records.length} total listings · ${records.filter((r) => r.status === "passed" || r.status === "archived").length} past events`
        }
      />
      <MetricCard
        label="Events in review"
        value={unavailable ? null : pending}
        icon={Clock}
        iconClass="bg-amber-500/10 text-amber-700 dark:text-amber-400"
        caption={unavailable ? "Not connected" : "Awaiting moderation"}
      />
    </>
  );
}
export function EventReviewQueue() {
  const { records, unavailable } = useEventCatalog();
  const pending = records.filter((r) => r.status === "pending_review");
  return (
    <Card className="overflow-hidden">
      <SectionHeading
        title="Event review queue"
        description={
          unavailable
            ? "Listing data not connected"
            : `${pending.length} listings awaiting review`
        }
        action={
          <Link
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand"
            href="/events"
          >
            All events <ArrowRight className="size-4" />
          </Link>
        }
      />
      <div className="divide-y divide-border border-t border-border">
        {pending.length ? (
          pending.map((r) => (
            <Link
              key={r.id}
              href={`/events/${r.id}`}
              className="flex items-center gap-3 px-5 py-3.5 hover:bg-muted/40"
            >
              <div className="size-12 shrink-0 overflow-hidden rounded-lg">
                <MediaImage
                  src={r.image_url}
                  alt=""
                  className="h-full w-full"
                />
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold">{r.title}</p>
                <p className="truncate text-xs text-muted-foreground">
                  {r.organizerName} · {formatDate(r.start_time)}
                </p>
              </div>
              <ArrowRight className="size-4 shrink-0 text-muted-foreground" />
            </Link>
          ))
        ) : (
          <p className="p-5 text-sm text-muted-foreground">
            {unavailable ? "No data available" : "No listings awaiting review"}
          </p>
        )}
      </div>
    </Card>
  );
}
