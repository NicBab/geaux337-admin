"use client";
import { useState } from "react";
import { Plus, RefreshCw } from "lucide-react";
import { CreateEventModal } from "./CreateEventModal";
import { promotionStatusLabel } from "../event-promotions";
import { useEventCategories } from "../hooks/useEventCategories";
import { CreateCategoryModal } from "./CreateCategoryModal";
import { categoryLabels } from "../event-categories";
import { PageHeading } from "@/components/layout/PageHeading";
import { Card } from "@/components/ui/Card";
import { DataTable, type TableColumn } from "@/components/ui/DataTable";
import { FilterToolbar } from "@/components/ui/FilterToolbar";
import { Select } from "@/components/ui/Select";
import { MediaImage } from "@/components/ui/MediaImage";
import { formatDate, formatTime } from "@/lib/dates";
import type { AdminEvent } from "../events.types";
import { useEventCatalog } from "../hooks/useEventCatalog";
import { EventStatusBadge, eventStatuses } from "./EventStatusBadge";
import { Button } from "@/components/ui/Button";
const columns: TableColumn<AdminEvent>[] = [
  {
    id: "title",
    title: "Event",
    render: (r) => (
      <div className="flex items-center gap-3">
        <div className="size-12 shrink-0 overflow-hidden rounded-lg">
          <MediaImage src={r.image_url} alt="" className="h-full w-full" />
        </div>
        <div className="min-w-0">
          <p className="max-w-56 truncate font-semibold">{r.title}</p>
          <p className="text-xs font-normal text-muted-foreground">
            {r.categoryLabel ?? categoryLabels[r.category] ?? r.category} ·{" "}
            {r.city}
          </p>
          {(r.promotionGrant ||
            (r.promotion_plan && r.promotion_plan !== "standard")) && (
            <p className="mt-0.5 text-xs font-medium text-brand">
              {promotionStatusLabel(r.promotion_plan, r.promotionGrant)}
            </p>
          )}
        </div>
      </div>
    ),
  },
  { id: "organizer", title: "Organizer", render: (r) => r.organizerName },
  {
    id: "schedule",
    title: "Date & time",
    render: (r) => (
      <div className="whitespace-nowrap">
        {formatDate(r.start_time)}
        <p className="text-xs text-muted-foreground">
          {formatTime(r.start_time)}
        </p>
      </div>
    ),
  },
  {
    id: "ticketing",
    title: "Ticketing",
    render: (r) =>
      r.ticket_mode === "external"
        ? "External"
        : r.ticket_mode === "native"
          ? "Native (future)"
          : "No tickets",
  },
  {
    id: "views",
    title: "Views",
    render: (r) => r.views?.toLocaleString("en-US") ?? "—",
    className: "text-right tabular",
  },
  {
    id: "status",
    title: "Status",
    render: (r) => <EventStatusBadge status={r.status} />,
  },
];
export function EventListPage({
  initialSearch = "",
}: {
  initialSearch?: string;
}) {
  const { records, unavailable, loading, error, busy, refresh } =
    useEventCatalog();
  const { categories, categoriesError, refreshCategories } =
    useEventCategories();
  const [addingCategory, setAddingCategory] = useState(false);
  const [creating, setCreating] = useState(false);
  const [search, setSearch] = useState(initialSearch);
  const [status, setStatus] = useState("all");
  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState("recent");
  const rows = records
    .filter(
      (r) =>
        (status === "all" || r.status === status) &&
        (category === "all" || r.category === category) &&
        [r.title, r.organizerName, r.city].some((v) =>
          v.toLowerCase().includes(search.trim().toLowerCase()),
        ),
    )
    .sort((a, b) =>
      sort === "date"
        ? a.start_time.localeCompare(b.start_time)
        : sort === "views"
          ? (b.views ?? 0) - (a.views ?? 0)
          : b.submitted.localeCompare(a.submitted),
    );
  const pending = records.filter((r) => r.status === "pending_review").length;
  return (
    <>
      <PageHeading
        title="Events"
        description="Create, review, and monitor every event listing on the platform."
        actions={
          <>
            <Button variant="outline" onClick={() => setAddingCategory(true)}>
              <Plus className="size-4" /> Create category
            </Button>
            <Button
              variant="outline"
              onClick={() => setStatus("pending_review")}
              disabled={unavailable}
            >
              Review queue ({unavailable ? "—" : pending})
            </Button>
            <Button
              variant="outline"
              disabled={busy || loading}
              onClick={() => {
                refresh();
                refreshCategories();
              }}
            >
              <RefreshCw className="size-4" /> Refresh
            </Button>
            <Button
              disabled={unavailable || busy}
              onClick={() => setCreating(true)}
            >
              <Plus className="size-4" /> Create event
            </Button>
          </>
        }
      />
      <Card className="overflow-hidden">
        {categoriesError && (
          <p role="alert" className="px-4 pt-4 text-sm text-destructive">
            {categoriesError}{" "}
            <button
              type="button"
              className="underline"
              onClick={refreshCategories}
            >
              Retry
            </button>
          </p>
        )}
        {error && (
          <p role="alert" className="px-4 pt-4 text-sm text-destructive">
            {error}
          </p>
        )}
        <FilterToolbar
          search={search}
          onSearch={setSearch}
          placeholder="Search events"
          onClear={() => {
            setSearch("");
            setStatus("all");
            setCategory("all");
            setSort("recent");
          }}
        >
          <Select
            aria-label="Filter event status"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            <option value="all">All statuses</option>
            {Object.entries(eventStatuses).map(([value, { label }]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </Select>
          <Select
            aria-label="Filter event category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="all">All categories</option>
            {categories.map(({ id: value, label }) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </Select>
          <Select
            aria-label="Sort events"
            value={sort}
            onChange={(e) => setSort(e.target.value)}
          >
            <option value="recent">Recently submitted</option>
            <option value="date">Event date</option>
            <option value="views">Most viewed</option>
          </Select>
        </FilterToolbar>
        <DataTable
          rows={rows}
          columns={columns}
          href={(r) => `/events/${r.id}`}
          label="Events"
          empty={
            loading
              ? "Loading events…"
              : unavailable
                ? "Unable to load events"
                : "No matching events"
          }
        />
        <p className="border-t border-border px-4 py-3 text-xs text-muted-foreground">
          {unavailable
            ? loading
              ? "Loading…"
              : "Data unavailable"
            : `${rows.length} of ${records.length} events`}
        </p>
      </Card>
      {addingCategory && (
        <CreateCategoryModal
          onClose={() => setAddingCategory(false)}
          onCreated={() => {
            refreshCategories();
            setAddingCategory(false);
          }}
        />
      )}
      {creating && (
        <CreateEventModal
          onClose={() => setCreating(false)}
          onCreated={() => {
            setSearch("");
            setStatus("all");
            setCategory("all");
            setSort("recent");
            setCreating(false);
          }}
        />
      )}
    </>
  );
}
