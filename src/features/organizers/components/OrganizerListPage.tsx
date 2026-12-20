"use client";
import { useState } from "react";
import { Building2 } from "lucide-react";
import { PageHeading } from "@/components/layout/PageHeading";
import { Card } from "@/components/ui/Card";
import { DataTable, type TableColumn } from "@/components/ui/DataTable";
import { FilterToolbar } from "@/components/ui/FilterToolbar";
import { Select } from "@/components/ui/Select";
import { formatDate } from "@/lib/dates";
import type { OrganizerAccount } from "../organizers.types";
import { useOrganizerCatalog } from "../hooks/useOrganizerCatalog";
import {
  OrganizerStatusBadge,
  organizerStatuses,
} from "./OrganizerStatusBadge";
const columns: TableColumn<OrganizerAccount>[] = [
  {
    id: "name",
    title: "Organizer",
    render: (r) => (
      <div className="flex items-center gap-3">
        <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-brand-soft text-brand">
          <Building2 className="size-5" />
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
  { id: "contact", title: "Contact", render: (r) => r.contact },
  { id: "city", title: "City", render: (r) => r.city },
  { id: "joined", title: "Registered", render: (r) => formatDate(r.joined) },
  {
    id: "status",
    title: "Status",
    render: (r) => <OrganizerStatusBadge status={r.status} />,
  },
];
export function OrganizerListPage() {
  const { records, unavailable } = useOrganizerCatalog();
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");
  const rows = records.filter(
    (r) =>
      (status === "all" || r.status === status) &&
      [r.name, r.email, r.city, r.contact].some((v) =>
        v.toLowerCase().includes(search.trim().toLowerCase()),
      ),
  );
  return (
    <>
      <PageHeading
        title="Organizers"
        description="Review organizer registrations and manage business accounts."
      />
      <Card className="overflow-hidden">
        <FilterToolbar
          search={search}
          onSearch={setSearch}
          placeholder="Search organizers"
          onClear={() => {
            setSearch("");
            setStatus("all");
          }}
        >
          <Select
            aria-label="Filter organizer status"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            <option value="all">All statuses</option>
            {Object.entries(organizerStatuses).map(([value, { label }]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </Select>
        </FilterToolbar>
        <DataTable
          rows={rows}
          columns={columns}
          href={(r) => `/organizers/${r.id}`}
          label="Organizers"
          empty={
            unavailable
              ? "Organizer data not connected"
              : "No matching organizers"
          }
        />
        <p className="border-t border-border px-4 py-3 text-xs text-muted-foreground">
          {unavailable
            ? "Data unavailable"
            : `${rows.length} of ${records.length} organizers`}
        </p>
      </Card>
    </>
  );
}
