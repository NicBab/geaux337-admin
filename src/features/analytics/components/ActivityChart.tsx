"use client";
import { useState } from "react";
import { Card } from "@/components/ui/Card";
import { Select } from "@/components/ui/Select";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { formatDate } from "@/lib/dates";
import type { ActivityDay, ActivityMetric } from "../analytics.types";
export const metricLabels: Record<ActivityMetric, string> = {
  activeUsers: "Active users",
  eventViews: "Event views",
  saves: "Event saves",
  ticketClicks: "Ticket link clicks",
  newRegistrations: "New registrations",
};
export function ActivityChart({
  records,
  unavailable,
}: {
  records: ActivityDay[];
  unavailable: boolean;
}) {
  const [metric, setMetric] = useState<ActivityMetric>("eventViews");
  const max = Math.max(1, ...records.map((d) => d[metric]));
  const ceiling = Math.ceil(max / 25) * 25;
  return (
    <Card className="overflow-hidden">
      <SectionHeading
        title="Platform activity"
        description={
          unavailable
            ? "Usage analytics not connected"
            : `Daily ${metricLabels[metric].toLowerCase()} · sample activity`
        }
        action={
          <Select
            aria-label="Choose activity metric"
            value={metric}
            onChange={(e) => setMetric(e.target.value as ActivityMetric)}
          >
            {Object.entries(metricLabels).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </Select>
        }
      />
      {unavailable || !records.length ? (
        <div className="grid min-h-56 place-items-center px-4 text-sm text-muted-foreground">
          No usage data available
        </div>
      ) : (
        <div className="px-5 pb-5">
          <div className="relative flex h-52 gap-2">
            <div className="flex w-9 shrink-0 flex-col justify-between pt-0 pb-0 text-right text-[10px] tabular text-muted-foreground">
              {[ceiling, Math.round(ceiling / 2), 0].map((v, i) => (
                <span key={i}>{v}</span>
              ))}
            </div>
            <div className="relative min-w-0 flex-1">
              <div className="pointer-events-none absolute inset-0 flex flex-col justify-between">
                {[0, 1, 2].map((i) => (
                  <div
                    key={i}
                    className="border-t border-dashed border-border"
                  />
                ))}
              </div>
              <div className="relative flex h-full items-end gap-1 sm:gap-2">
                {records.map((d, i) => (
                  <div
                    key={d.id}
                    className="group relative flex h-full min-w-0 flex-1 items-end justify-center"
                    tabIndex={0}
                    aria-label={`${formatDate(d.day)}: ${d[metric]} ${metricLabels[metric]}`}
                  >
                    <div
                      className={`w-full max-w-10 rounded-t-md bg-brand transition-opacity hover:opacity-75 ${i === records.length - 1 ? "opacity-100" : "opacity-65"}`}
                      style={{ height: `${(d[metric] / ceiling) * 100}%` }}
                    />
                    <span className="pointer-events-none absolute bottom-full z-20 hidden whitespace-nowrap rounded-md bg-foreground px-2 py-1 text-[10px] text-background group-hover:block group-focus:block">
                      {d[metric].toLocaleString("en-US")}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="mt-3 ml-11 flex justify-between text-[10px] text-muted-foreground">
            <span>{formatDate(records[0].day)}</span>
            <span>{formatDate(records[records.length - 1].day)}</span>
          </div>
        </div>
      )}
    </Card>
  );
}
