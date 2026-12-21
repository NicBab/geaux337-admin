import { PageHeading } from "@/components/layout/PageHeading";
import { ClientOverview } from "@/features/clients/components/ClientOverview";
import {
  LiveOrganizerMetric,
  LiveOrganizerQueue,
} from "@/features/organizers/components/LiveOrganizerOverview";
import {
  EventOverview,
  EventReviewQueue,
} from "@/features/events/components/EventOverview";
import { ActivityChart } from "@/features/analytics/components/ActivityChart";
import { getAnalyticsCatalog } from "@/features/analytics/api/analytics-catalog";
import { AuditOverview } from "@/features/audit-logs/components/AuditOverview";
import { getAuditLogsCatalog } from "@/features/audit-logs/api/audit-logs-catalog";
export default async function Page() {
  const [analytics, audit] = await Promise.all([
    getAnalyticsCatalog(),
    getAuditLogsCatalog(),
  ]);
  return (
    <>
      <PageHeading
        title="Dashboard"
        description="Overview of platform accounts, listings, and community engagement."
      />
      <div className="grid grid-cols-2 gap-3 xl:grid-cols-4 xl:gap-4">
        <ClientOverview />
        <LiveOrganizerMetric />
        <EventOverview />
      </div>
      <div className="mt-5 grid gap-5 xl:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
        <ActivityChart
          records={analytics.records.slice(-7)}
          unavailable={analytics.unavailable}
        />
        <EventReviewQueue />
      </div>
      <div className="mt-5 grid gap-5 xl:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)]">
        <LiveOrganizerQueue />
        <AuditOverview catalog={audit} />
      </div>
    </>
  );
}
