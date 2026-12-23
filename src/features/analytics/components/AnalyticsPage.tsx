"use client";
import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { RefreshCw } from "lucide-react";
import { PageHeading } from "@/components/layout/PageHeading";
import { Select } from "@/components/ui/Select";
import { Card } from "@/components/ui/Card";
import { DataTable, type TableColumn } from "@/components/ui/DataTable";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { formatDate } from "@/lib/dates";
import type { ActivityDay, AnalyticsCatalog } from "../analytics.types";
import { ActivityChart } from "./ActivityChart";
import { AnalyticsOverview } from "./AnalyticsOverview";
const columns: TableColumn<ActivityDay>[] = [
  { id: "day", title: "Date", render: (r) => formatDate(r.day) },
  { id: "active", title: "Active users", render: (r) => r.activeUsers },
  { id: "new", title: "New accounts", render: (r) => r.newAccounts },
  { id: "views", title: "Event views", render: (r) => r.eventViews },
  { id: "saves", title: "Saves", render: (r) => r.saves },
  { id: "clicks", title: "Ticket clicks", render: (r) => r.ticketClicks },
];
export function AnalyticsPage({ catalog }: { catalog: AnalyticsCatalog }) {
  const router = useRouter();
  const [refreshing, startRefresh] = useTransition();
  const [range, setRange] = useState("14");
  const records = catalog.records.slice(-Number(range));
  return (
    <>
      <PageHeading
        title="Analytics"
        description="Monitor platform usage, acquisition and event discovery engagement."
        actions={
          <>
            <Button
              variant="outline"
              disabled={refreshing}
              onClick={() => startRefresh(() => router.refresh())}
            >
              <RefreshCw className="size-4" /> Refresh
            </Button>
            <Select
              aria-label="Analytics date range"
              value={range}
              onChange={(e) => setRange(e.target.value)}
            >
              <option value="7">7-day range</option>
              <option value="14">14-day range</option>
            </Select>
          </>
        }
      />
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-3 2xl:grid-cols-5">
        <AnalyticsOverview
          records={records}
          unavailable={catalog.unavailable}
        />
      </div>
      <div className="mt-5">
        <ActivityChart records={records} unavailable={catalog.unavailable} />
      </div>
      <Card className="mt-5 overflow-hidden">
        <SectionHeading
          title="Daily usage"
          description="Central time · active users count signed-in consumer accounts once per day. New accounts are first local identities, not Clerk registration timestamps."
        />
        <DataTable
          rows={[...records].reverse()}
          columns={columns}
          label="Daily usage"
          empty="Usage data unavailable"
        />
      </Card>
    </>
  );
}
