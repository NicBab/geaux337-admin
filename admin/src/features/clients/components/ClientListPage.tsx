"use client";
import { useState } from "react";
import { RefreshCw } from "lucide-react";
import { PageHeading } from "@/components/layout/PageHeading";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { DataTable, type TableColumn } from "@/components/ui/DataTable";
import { FilterToolbar } from "@/components/ui/FilterToolbar";
import { formatDate } from "@/lib/dates";
import type { DirectoryClient } from "../clients.types";
import { useClients } from "../hooks/useClients";
import { ClientStatusBadge } from "./ClientStatusBadge";
const columns: TableColumn<DirectoryClient>[] = [
  {
    id: "name",
    title: "Client",
    render: (r) => {
      const label =
        r.username || r.name || r.phone || r.email || "Unnamed account";
      return (
        <div className="flex items-center gap-3">
          <span className="grid size-10 shrink-0 place-items-center rounded-full bg-brand-soft text-sm text-brand">
            {label.slice(0, 2).toUpperCase()}
          </span>
          <span>
            <span className="block font-semibold">{label}</span>
            {r.name && r.username && (
              <span className="block text-xs font-normal text-muted-foreground">
                {r.name}
              </span>
            )}
          </span>
        </div>
      );
    },
  },
  { id: "phone", title: "Phone", render: (r) => r.phone ?? "—" },
  { id: "email", title: "Email", render: (r) => r.email ?? "—" },
  {
    id: "connected",
    title: "Connected accounts",
    render: (r) => r.connectedAccounts.join(", ") || "—",
  },
  { id: "joined", title: "Joined", render: (r) => formatDate(r.joined) },
  {
    id: "lastActive",
    title: "Last active",
    render: (r) => (r.lastActive ? formatDate(r.lastActive) : "—"),
  },
  {
    id: "status",
    title: "Status",
    render: (r) => <ClientStatusBadge status={r.status} />,
  },
];
export function ClientListPage() {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const { records, total, pageSize, error, refresh } = useClients({
    page,
    search,
  });
  return (
    <>
      <PageHeading
        title="Clients"
        description="Manage consumer accounts across Geaux337."
      />
      <Card className="overflow-hidden">
        <FilterToolbar
          search={search}
          onSearch={(value) => {
            setSearch(value);
            setPage(1);
          }}
          placeholder="Search username, name, phone, or email"
          onClear={() => {
            setSearch("");
            setPage(1);
          }}
        >
          <Button variant="outline" onClick={refresh}>
            <RefreshCw className="size-4" />
            Refresh
          </Button>
        </FilterToolbar>
        {error ? (
          <p role="alert" className="p-5 text-sm text-destructive">
            {error}
          </p>
        ) : !records ? (
          <p className="p-5 text-sm">Loading accounts…</p>
        ) : (
          <DataTable
            rows={records}
            columns={columns}
            href={(r) => "/clients/" + encodeURIComponent(r.id)}
            label="Clients"
            empty="No matching registered accounts"
          />
        )}
        {records && total !== undefined && pageSize && (
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border p-4 text-sm">
            <span>
              {total} accounts · Page {page} of{" "}
              {Math.max(1, Math.ceil(total / pageSize))}
            </span>
            <div className="flex gap-2">
              <Button
                variant="outline"
                disabled={page === 1}
                onClick={() => setPage((p) => p - 1)}
              >
                Previous
              </Button>
              <Button
                variant="outline"
                disabled={page * pageSize >= total}
                onClick={() => setPage((p) => p + 1)}
              >
                Next
              </Button>
            </div>
          </div>
        )}
      </Card>
    </>
  );
}
