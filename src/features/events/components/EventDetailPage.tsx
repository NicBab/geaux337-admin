"use client";
import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ExternalLink,
  Eye,
  Heart,
  MousePointerClick,
} from "lucide-react";
import { PageHeading } from "@/components/layout/PageHeading";
import { Card } from "@/components/ui/Card";
import { Button, buttonClass } from "@/components/ui/Button";
import { DetailFields } from "@/components/ui/DetailFields";
import { ConfirmAction } from "@/components/ui/ConfirmAction";
import { useEventImage } from "../hooks/useEventImage";
import { MediaImage } from "@/components/ui/MediaImage";
import { MetricCard } from "@/components/ui/MetricCard";
import { formatDate, formatTime } from "@/lib/dates";
import { useEventCatalog } from "../hooks/useEventCatalog";
import { CreateEventModal } from "./CreateEventModal";
import { EventPromotionPanel } from "./EventPromotionPanel";
import { businessWebsiteUrl } from "../event-website";
import { EventStatusBadge } from "./EventStatusBadge";
import type {
  EventStatus,
  ModerationAction,
  AdminEvent,
} from "../events.types";
const labels: Partial<Record<EventStatus, string>> = {
  published: "Approve event",
  rejected: "Reject event",
  unpublished: "Unpublish event",
  cancelled: "Cancel event",
};
export function EventDetailPage({ id }: { id: string }) {
  const { records, loading, unavailable, error, busy, refresh, changeStatus } =
    useEventCatalog();
  const record = records.find((r) => r.id === id);
  const image = useEventImage(
    record?.image_url ? null : (record?.imageId ?? null),
  );
  const [action, setAction] = useState<{
    status: EventStatus;
    record: AdminEvent;
  } | null>(null);
  const [editing, setEditing] = useState<AdminEvent | null>(null);
  if (!record)
    return (
      <>
        <PageHeading
          title={loading ? "Loading event…" : "Event unavailable"}
          description={
            error ?? "This listing is not available in the current catalog."
          }
        />
        {!loading && unavailable && (
          <Button onClick={refresh} variant="outline" className="mr-2">
            Retry
          </Button>
        )}
        <Link href="/events" className={buttonClass("outline")}>
          Back to events
        </Link>
      </>
    );
  const website = businessWebsiteUrl(record.website_url);
  const actions: EventStatus[] =
    record.status === "draft"
      ? ["rejected", "cancelled"]
      : record.status === "pending_review"
        ? ["published", "rejected", "cancelled"]
        : record.status === "published"
          ? ["rejected", "unpublished", "cancelled"]
          : record.status === "passed"
            ? ["rejected", "unpublished"]
            : record.status === "unpublished"
              ? ["published", "cancelled"]
              : record.status === "rejected"
                ? ["published"]
                : [];
  const canEdit =
    record.organizationId === null &&
    ["draft", "published"].includes(record.status);
  const moderation: Partial<Record<EventStatus, ModerationAction>> = {
    published: "PUBLISH",
    rejected: "REJECT",
    unpublished: "UNPUBLISH",
    cancelled: "CANCEL",
  };
  return (
    <>
      <Link
        href="/events"
        className="mb-4 inline-flex items-center gap-2 text-sm font-medium text-brand"
      >
        <ArrowLeft className="size-4" />
        All events
      </Link>
      <PageHeading
        title={record.title}
        description={`${record.city} · ${record.organizerName}`}
        actions={
          <>
            <EventStatusBadge status={record.status} />
            {canEdit && (
              <Button
                disabled={busy || unavailable}
                onClick={() => setEditing(record)}
              >
                Edit event
              </Button>
            )}
            <Button variant="outline" disabled={busy} onClick={refresh}>
              Refresh
            </Button>
          </>
        }
      />
      <div className="grid gap-5 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
        <Card className="overflow-hidden">
          <div className="aspect-[2.8/1] bg-muted">
            <MediaImage
              src={record.image_url ?? image.preview}
              alt={record.title}
              className="h-full w-full"
            />
          </div>
          {image.previewError && (
            <p role="alert" className="px-5 pt-3 text-xs text-destructive">
              {image.previewError}{" "}
              <Button variant="ghost" onClick={image.retryPreview}>
                Retry preview
              </Button>
            </p>
          )}
          <div className="p-5">
            <h2 className="mb-4 text-base font-semibold">Listing details</h2>
            <DetailFields
              fields={[
                {
                  label: "Organizer",
                  value: record.organizerId ? (
                    <Link
                      className="text-brand hover:underline"
                      href={`/organizers/${record.organizerId}`}
                    >
                      {record.organizerName}
                    </Link>
                  ) : (
                    record.organizerName
                  ),
                },
                {
                  label: "Category",
                  value: <span className="capitalize">{record.category}</span>,
                },
                {
                  label: "Starts (Central)",
                  value: `${formatDate(record.start_time)} · ${formatTime(record.start_time)}`,
                },
                {
                  label: "Ends (Central)",
                  value: `${formatDate(record.end_time)} · ${formatTime(record.end_time)}`,
                },
                { label: "Venue", value: record.venue_name },
                {
                  label: "Location",
                  value: `${record.address}, ${record.city}`,
                },
                ...(website
                  ? [
                      {
                        label: "Business website",
                        value: (
                          <a
                            href={website}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 break-all text-brand hover:underline"
                          >
                            Visit website{" "}
                            <ExternalLink className="size-3.5 shrink-0" />
                          </a>
                        ),
                      },
                    ]
                  : []),
                { label: "Age information", value: record.age_info },
                { label: "Submitted", value: formatDate(record.submitted) },
              ]}
            />
            <h3 className="mt-6 text-xs font-medium text-muted-foreground">
              Description
            </h3>
            <p className="mt-1 text-sm leading-relaxed">{record.description}</p>
          </div>
        </Card>
        <div className="space-y-5">
          <Card className="p-5">
            <h2 className="text-base font-semibold">Moderation</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Vetted organizers publish directly. Reject or unpublish a listing
              when necessary; historical records are retained.
            </p>
            {record.lastReason && (
              <div className="mt-4 rounded-xl bg-muted p-3">
                <p className="text-xs font-medium text-muted-foreground">
                  Last decision
                </p>
                <p className="mt-1 break-words text-sm">{record.lastReason}</p>
              </div>
            )}
            <div className="mt-4 flex flex-col gap-2">
              {actions.map((item) => (
                <Button
                  key={item}
                  disabled={
                    busy ||
                    unavailable ||
                    (item === "published" && record.ticket_mode === "native")
                  }
                  variant={item === "published" ? "primary" : "danger"}
                  onClick={() => setAction({ status: item, record })}
                >
                  {labels[item]}
                </Button>
              ))}
              {!actions.length && (
                <p className="text-xs text-muted-foreground">
                  No moderation action is available for this status.
                </p>
              )}
            </div>
          </Card>
          <Card className="p-5">
            <h2 className="mb-4 text-base font-semibold">Ticketing</h2>
            <DetailFields
              fields={[
                {
                  label: "Mode",
                  value:
                    record.ticket_mode === "native"
                      ? "Native (future)"
                      : record.ticket_mode === "external"
                        ? "External link"
                        : "No tickets required",
                },
                {
                  label: "Price",
                  value:
                    record.price === 0 ? "Free" : `$${record.price.toFixed(2)}`,
                },
                ...(record.ticket_mode === "native"
                  ? [
                      { label: "Capacity", value: record.capacity },
                      {
                        label: "Maximum per order",
                        value: record.max_per_order ?? 6,
                      },
                      {
                        label: "Remaining spots",
                        value: record.remaining ?? "Not available",
                      },
                    ]
                  : []),
              ]}
            />
            {record.ticket_mode === "external" &&
              record.ticket_url &&
              /^https:\/\//.test(record.ticket_url) && (
                <a
                  href={record.ticket_url}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-4 inline-flex max-w-full items-center gap-2 text-sm font-medium text-brand"
                >
                  <span className="truncate">{record.ticket_url}</span>
                  <ExternalLink className="size-4 shrink-0" />
                </a>
              )}
            {record.ticket_mode === "native" && (
              <p className="mt-4 rounded-lg bg-brand-soft p-3 text-xs text-brand">
                Native tickets cannot be approved for launch until payment and
                inventory integration is enabled.
              </p>
            )}
          </Card>
          <EventPromotionPanel
            key={`${record.id}-${record.promotion_plan ?? "standard"}`}
            record={record}
          />
        </div>
      </div>
      <h2 className="mb-3 mt-6 text-base font-semibold">Listing engagement</h2>
      <p className="mb-3 text-xs text-muted-foreground">
        All-time views, saves and external ticket-link clicks.
      </p>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
        <MetricCard label="Event views" value={record.views} icon={Eye} />
        <MetricCard
          label="Saves"
          value={record.saves}
          icon={Heart}
          iconClass="bg-ember/10 text-ember"
        />
        <MetricCard
          label="Ticket link clicks"
          value={record.ticket_clicks}
          icon={MousePointerClick}
        />
      </div>
      {editing && (
        <CreateEventModal
          event={editing}
          onClose={() => setEditing(null)}
          onCreated={() => setEditing(null)}
        />
      )}
      {action && (
        <ConfirmAction
          title={labels[action.status] ?? "Update event"}
          description={
            action.status === "rejected"
              ? `Reject ${record.title} and remove it from public discovery. Its record and metrics will be retained.`
              : `Confirm the listing decision for ${record.title}.`
          }
          confirmLabel={labels[action.status] ?? "Confirm"}
          danger={action.status !== "published"}
          live
          onClose={() => setAction(null)}
          onConfirm={async (reason) => {
            const decision = moderation[action.status];
            if (!decision) throw new Error("Invalid moderation decision.");
            await changeStatus(action.record, decision, reason);
          }}
        />
      )}
    </>
  );
}
