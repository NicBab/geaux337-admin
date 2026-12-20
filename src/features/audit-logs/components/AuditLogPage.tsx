"use client";
import { useState } from "react";
import { PageHeading } from "@/components/layout/PageHeading";
import { Card } from "@/components/ui/Card";
import { FilterToolbar } from "@/components/ui/FilterToolbar";
import { DataTable, type TableColumn } from "@/components/ui/DataTable";
import { Select } from "@/components/ui/Select";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { formatDate, formatTime } from "@/lib/dates";
import type { DevelopmentCatalog } from "@/lib/development-catalog";
import type { AuditEntry } from "../audit-logs.types";
const columns: TableColumn<AuditEntry>[] = [
  {
    id: "time",
    title: "Date & time (Central)",
    render: (r) => (
      <div className="whitespace-nowrap">
        {formatDate(r.timestamp)}
        <p className="text-xs text-muted-foreground">
          {formatTime(r.timestamp)}
        </p>
      </div>
    ),
  },
  { id: "actor", title: "Actor", render: (r) => r.actor },
  {
    id: "action",
    title: "Action",
    render: (r) => <strong className="font-semibold">{r.action}</strong>,
  },
  { id: "resource", title: "Resource", render: (r) => r.resource },
  {
    id: "result",
    title: "Outcome",
    render: (r) => (
      <StatusBadge
        label={r.outcome === "success" ? "Success" : "Denied"}
        tone={r.outcome === "success" ? "positive" : "negative"}
      />
    ),
  },
  {
    id: "detail",
    title: "Details",
    render: (r) => (
      <p className="min-w-48 max-w-72 whitespace-normal text-xs text-muted-foreground">
        {r.detail}
      </p>
    ),
  },
];
export function AuditLogPage({
  catalog,
}: {
  catalog: DevelopmentCatalog<AuditEntry>;
}) {
  const [search, setSearch] = useState("");
  const [domain, setDomain] = useState("all");
  const [outcome, setOutcome] = useState("all");
  const rows = catalog.records.filter(
    (r) =>
      (domain === "all" || domain === r.domain) &&
      (outcome === "all" || outcome === r.outcome) &&
      [r.actor, r.action, r.resource, r.detail].some((v) =>
        v.toLowerCase().includes(search.trim().toLowerCase()),
      ),
  );
  return (
    <>
      <PageHeading
        title="Audit logs"
        description="Read-only history of platform administration and security activity."
      />
      <Card className="mb-5 p-4 text-sm text-muted-foreground">
        {catalog.preview
          ? "Sample historical audit entries only. Preview review actions are not audit records. Authoritative, append-only audit logging will be implemented by the server."
          : "Audit logging is not connected."}
      </Card>
      <Card className="overflow-hidden">
        <FilterToolbar
          placeholder="Search audit logs"
          search={search}
          onSearch={setSearch}
          onClear={() => {
            setSearch("");
            setDomain("all");
            setOutcome("all");
          }}
        >
          <Select
            aria-label="Filter audit domain"
            value={domain}
            onChange={(e) => setDomain(e.target.value)}
          >
            <option value="all">All domains</option>
            <option value="clients">Clients</option>
            <option value="organizers">Organizers</option>
            <option value="events">Events</option>
            <option value="security">Security</option>
          </Select>
          <Select
            aria-label="Filter audit outcome"
            value={outcome}
            onChange={(e) => setOutcome(e.target.value)}
          >
            <option value="all">All outcomes</option>
            <option value="success">Success</option>
            <option value="denied">Denied</option>
          </Select>
        </FilterToolbar>
        <DataTable
          rows={rows}
          columns={columns}
          label="Audit logs"
          empty={
            catalog.unavailable
              ? "Audit history not connected"
              : "No matching entries"
          }
        />
        <p className="border-t border-border px-4 py-3 text-xs text-muted-foreground">
          {catalog.unavailable
            ? "Data unavailable"
            : `${rows.length} of ${catalog.records.length} entries`}
        </p>
      </Card>
    </>
  );
}
