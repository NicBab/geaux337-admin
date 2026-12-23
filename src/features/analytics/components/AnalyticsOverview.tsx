"use client";
import { Eye, Heart, MousePointerClick, UserPlus, Users } from "lucide-react";
import { MetricCard } from "@/components/ui/MetricCard";
import type { ActivityDay, ActivityMetric } from "../analytics.types";
export function AnalyticsOverview({
  records,
  unavailable,
}: {
  records: ActivityDay[];
  unavailable: boolean;
}) {
  function sum(metric: ActivityMetric) {
    return unavailable || !records.length
      ? null
      : records.reduce((n, r) => n + r[metric], 0);
  }
  const avg =
    unavailable || !records.length
      ? null
      : Math.round(
          records.reduce((n, r) => n + r.activeUsers, 0) / records.length,
        );
  return (
    <>
      <MetricCard
        label="Average daily active users"
        value={avg}
        icon={Users}
        caption="Signed-in consumer users · selected range"
      />
      <MetricCard
        label="New app accounts"
        value={sum("newAccounts")}
        caption="First Geaux337 account activity"
        icon={UserPlus}
        iconClass="bg-bayou/10 text-bayou"
      />
      <MetricCard
        label="Event views"
        value={sum("eventViews")}
        icon={Eye}
        iconClass="bg-cat-arts/10 text-cat-arts"
      />
      <MetricCard
        label="Event saves"
        value={sum("saves")}
        caption="Successful save actions"
        icon={Heart}
        iconClass="bg-ember/10 text-ember"
      />
      <MetricCard
        label="Ticket link clicks"
        value={sum("ticketClicks")}
        icon={MousePointerClick}
        caption="Clicks, not ticket sales"
      />
    </>
  );
}
