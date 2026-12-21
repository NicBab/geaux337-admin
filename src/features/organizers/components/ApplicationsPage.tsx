"use client";
import { useState } from "react";
import { RefreshCw } from "lucide-react";
import { PageHeading } from "@/components/layout/PageHeading";
import { Card } from "@/components/ui/Card";
import { DataTable, type TableColumn } from "@/components/ui/DataTable";
import { FilterToolbar } from "@/components/ui/FilterToolbar";
import { Select } from "@/components/ui/Select";
import { Button } from "@/components/ui/Button";
import { formatDate } from "@/lib/dates";
import { useApplications } from "../hooks/useApplications";
import type { Application } from "../api/applications";
import { ApplicationStatus } from "./ApplicationStatus";
const columns: TableColumn<Application>[] = [
  {
    id: "organization",
    title: "Organizer",
    render: (r) => <span className="font-semibold">{r.organization}</span>,
  },
  { id: "email", title: "Contact email", render: (r) => r.contactEmail },
  { id: "focus", title: "Event focus", render: (r) => r.eventFocus },
  {
    id: "submitted",
    title: "Registered",
    render: (r) => formatDate(r.createdAt),
  },
  {
    id: "status",
    title: "Status",
    render: (r) => <ApplicationStatus status={r.status} />,
  },
];
export function ApplicationsPage() {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");
  const [page, setPage] = useState(1);
  const { records, error, refresh, total, pageSize } = useApplications({
    page,
    search,
    status,
  });
  const rows = records ?? [];
  return (
    <>
      <PageHeading
        title="Organizers"
        description="Review organizer registrations and activation status."
      />
      <Card className="overflow-hidden">
        <FilterToolbar
          search={search}
          onSearch={(value) => {
            setSearch(value);
            setPage(1);
          }}
          placeholder="Search organizers"
          onClear={() => {
            setSearch("");
            setStatus("all");
            setPage(1);
          }}
        >
          <Select
            aria-label="Filter organizer status"
            value={status}
            onChange={(e) => {
              setStatus(e.target.value);
              setPage(1);
            }}
          >
            <option value="all">All statuses</option>
            <option value="PENDING">Pending review</option>
            <option value="APPROVED">Awaiting activation</option>
            <option value="ACTIVE">Active</option>
            <option value="REJECTED">Rejected</option>
          </Select>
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
          <p className="p-5 text-sm">Loading applications…</p>
        ) : (
          <DataTable
            rows={rows}
            columns={columns}
            href={(r) => "/organizers/" + r.id}
            empty="No organizer applications"
            label="Organizer applications"
          />
        )}
        {records && total !== undefined && pageSize && (
          <div className="flex items-center justify-between gap-3 border-t border-border p-4 text-sm">
            <span>
              {total} applications · Page {page} of{" "}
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
