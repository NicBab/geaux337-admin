"use client";
import { useState } from "react";
import { Ticket, Wallet, Users, RotateCcw, CreditCard } from "lucide-react";
import { PageHeading } from "@/components/layout/PageHeading";
import { Card } from "@/components/ui/Card";
import { MetricCard } from "@/components/ui/MetricCard";
import { DataTable, type TableColumn } from "@/components/ui/DataTable";
import { Select } from "@/components/ui/Select";
import { Label } from "@/components/ui/Label";
import type { DevelopmentCatalog } from "@/lib/development-catalog";
import type { TicketSalesRecord } from "../tickets.types";

const currency = (cents: number) =>
  (cents / 100).toLocaleString("en-US", { style: "currency", currency: "USD" });
const columns: TableColumn<TicketSalesRecord>[] = [
  {
    id: "event",
    title: "Event",
    render: (row) => (
      <div>
        <p className="font-semibold">{row.eventTitle}</p>
        <p className="mt-1 text-xs text-muted-foreground">
          {row.organizerName}
        </p>
      </div>
    ),
  },
  {
    id: "sold",
    title: "Tickets sold",
    render: (row) => `${row.sold} / ${row.capacity}`,
  },
  {
    id: "remaining",
    title: "Available",
    render: (row) => row.capacity - row.sold,
  },
  {
    id: "attendance",
    title: "Checked in",
    render: (row) => `${row.checkedIn} / ${row.sold}`,
  },
  {
    id: "sales",
    title: "Ticket sales",
    render: (row) => currency(row.salesCents),
  },
  {
    id: "refunds",
    title: "Refunded",
    render: (row) => currency(row.refundedCents),
  },
];
export function TicketSalesPage({
  catalog,
}: {
  catalog: DevelopmentCatalog<TicketSalesRecord>;
}) {
  const [organizer, setOrganizer] = useState("all");
  const organizers = [
    ...new Set(catalog.records.map((row) => row.organizerName)),
  ];
  const rows = catalog.records.filter(
    (row) => organizer === "all" || row.organizerName === organizer,
  );
  const totals = rows.reduce(
    (sum, row) => ({
      sold: sum.sold + row.sold,
      checkedIn: sum.checkedIn + row.checkedIn,
      sales: sum.sales + row.salesCents,
      refunds: sum.refunds + row.refundedCents,
    }),
    { sold: 0, checkedIn: 0, sales: 0, refunds: 0 },
  );
  const available = !catalog.unavailable;
  return (
    <>
      <PageHeading
        title="Ticketing"
        description="Platform-wide ticket sales, inventory and event attendance."
      />
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <MetricCard
          label="Ticket sales"
          value={available ? currency(totals.sales) : null}
          icon={Wallet}
          caption="After refunds, before fees"
        />
        <MetricCard
          label="Tickets sold"
          value={available ? totals.sold : null}
          icon={Ticket}
        />
        <MetricCard
          label="Checked in"
          value={available ? totals.checkedIn : null}
          icon={Users}
        />
        <MetricCard
          label="Refunds"
          value={available ? currency(totals.refunds) : null}
          icon={RotateCcw}
        />
      </div>
      <Card className="mt-5">
        <div className="flex flex-wrap items-end justify-between gap-3 p-5">
          <div>
            <h2 className="font-semibold">Sales by event</h2>
            <p className="mt-1 text-xs text-muted-foreground">
              {available
                ? "Fictional reporting records · not Stripe transactions."
                : "Ticket sales will be available after backend integration."}
            </p>
          </div>
          <div className="w-full max-w-xs">
            <Label htmlFor="ticket-organizer-filter">Organizer</Label>
            <div className="mt-2">
              <Select
                id="ticket-organizer-filter"
                value={organizer}
                onChange={(event) => setOrganizer(event.target.value)}
              >
                <option value="all">All organizers</option>
                {organizers.map((name) => (
                  <option key={name} value={name}>
                    {name}
                  </option>
                ))}
              </Select>
            </div>
          </div>
        </div>
        <DataTable
          rows={rows}
          columns={columns}
          label="Ticket sales"
          empty="Ticket sales not connected"
        />
      </Card>
      <Card className="mt-5 p-5">
        <div className="flex gap-3">
          <CreditCard className="size-5 shrink-0 text-brand" />
          <div>
            <h2 className="text-sm font-semibold">Stripe settlement</h2>
            <p className="mt-1 text-xs text-muted-foreground">
              Platform service fees, organizer payouts, disputes and payment
              reconciliation are not connected. No Stripe revenue is reported by
              this preview.
            </p>
          </div>
        </div>
      </Card>
    </>
  );
}
