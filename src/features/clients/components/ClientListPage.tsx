"use client";
import { useState } from "react";
import { PageHeading } from "@/components/layout/PageHeading";
import { Card } from "@/components/ui/Card";
import { DataTable, type TableColumn } from "@/components/ui/DataTable";
import { FilterToolbar } from "@/components/ui/FilterToolbar";
import { Select } from "@/components/ui/Select";
import { formatDate } from "@/lib/dates";
import type { ClientAccount } from "../clients.types";
import { useClientCatalog } from "../hooks/useClientCatalog";
import { ClientStatusBadge } from "./ClientStatusBadge";
const columns: TableColumn<ClientAccount>[] = [
  {
    id: "name",
    title: "Client",
    render: (r) => (
      <div className="flex items-center gap-3">
        <span className="grid size-10 shrink-0 place-items-center rounded-full bg-brand-soft text-sm text-brand">
          {r.name
            .split(" ")
            .map((n) => n[0])
            .slice(0, 2)
            .join("")}
        </span>
        <span>
          <span className="block font-semibold">{r.name}</span>
          <span className="block text-xs font-normal text-muted-foreground">
            {r.email}
          </span>
        </span>
      </div>
    ),
  },
  { id: "city", title: "City", render: (r) => r.city },
  { id: "provider", title: "Sign-in provider", render: (r) => r.provider },
  { id: "joined", title: "Joined", render: (r) => formatDate(r.joined) },
  {
    id: "lastActive",
    title: "Last active",
    render: (r) => formatDate(r.lastActive),
  },
  {
    id: "status",
    title: "Status",
    render: (r) => <ClientStatusBadge status={r.status} />,
  },
];
export function ClientListPage() {
  const { records, unavailable } = useClientCatalog();
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");
  const [provider, setProvider] = useState("all");
  const rows = records.filter(
    (r) =>
      (status === "all" || r.status === status) &&
      (provider === "all" || r.provider === provider) &&
      [r.name, r.email, r.city].some((v) =>
        v.toLowerCase().includes(search.trim().toLowerCase()),
      ),
  );
  return (
    <>
      <PageHeading
        title="Clients"
        description="Manage consumer accounts across Geaux337."
      />
      <Card className="overflow-hidden">
        <FilterToolbar
          search={search}
          onSearch={setSearch}
          placeholder="Search clients"
          onClear={() => {
            setSearch("");
            setStatus("all");
            setProvider("all");
          }}
        >
          <Select
            aria-label="Filter client status"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            <option value="all">All statuses</option>
            <option value="active">Active</option>
            <option value="suspended">Suspended</option>
          </Select>
          <Select
            aria-label="Filter sign-in provider"
            value={provider}
            onChange={(e) => setProvider(e.target.value)}
          >
            <option value="all">All providers</option>
            {[...new Set(records.map((r) => r.provider))].sort().map((p) => (
              <option key={p}>{p}</option>
            ))}
          </Select>
        </FilterToolbar>
        <DataTable
          rows={rows}
          columns={columns}
          href={(r) => `/clients/${r.id}`}
          label="Clients"
          empty={
            unavailable ? "Client data not connected" : "No matching clients"
          }
        />
        <p className="border-t border-border px-4 py-3 text-xs text-muted-foreground">
          {unavailable
            ? "Data unavailable"
            : `${rows.length} of ${records.length} clients`}
        </p>
      </Card>
    </>
  );
}
