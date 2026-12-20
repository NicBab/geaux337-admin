"use client";
import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { PageHeading } from "@/components/layout/PageHeading";
import { Card } from "@/components/ui/Card";
import { Button, buttonClass } from "@/components/ui/Button";
import { DetailFields } from "@/components/ui/DetailFields";
import { ConfirmAction } from "@/components/ui/ConfirmAction";
import { formatDate } from "@/lib/dates";
import { useOrganizerCatalog } from "../hooks/useOrganizerCatalog";
import { OrganizerStatusBadge } from "./OrganizerStatusBadge";
import type { OrganizerStatus } from "../organizers.types";
const actionLabels: Partial<Record<OrganizerStatus, string>> = {
  active: "Approve organizer",
  rejected: "Reject organizer",
  suspended: "Suspend organizer",
};
export function OrganizerDetailPage({ id }: { id: string }) {
  const { records, preview, unavailable, changeStatus } = useOrganizerCatalog();
  const record = records.find((r) => r.id === id);
  const [action, setAction] = useState<OrganizerStatus | null>(null);
  if (!record)
    return (
      <>
        <PageHeading
          title="Organizer unavailable"
          description="This organizer is not available in the current catalog."
        />
        <Link href="/organizers" className={buttonClass("outline")}>
          Back to organizers
        </Link>
      </>
    );
  const actions: OrganizerStatus[] =
    record.status === "pending"
      ? ["active", "rejected"]
      : record.status === "active"
        ? ["suspended"]
        : record.status === "suspended"
          ? ["active"]
          : [];
  function actionLabel(status: OrganizerStatus) {
    return status === "active" && record?.status === "suspended"
      ? "Reinstate organizer"
      : (actionLabels[status] ?? "Update organizer");
  }
  return (
    <>
      <Link
        href="/organizers"
        className="mb-4 inline-flex items-center gap-2 text-sm font-medium text-brand"
      >
        <ArrowLeft className="size-4" />
        All organizers
      </Link>
      <PageHeading
        title={record.name}
        description={record.city}
        actions={<OrganizerStatusBadge status={record.status} />}
      />
      <div className="grid gap-5 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
        <Card className="p-5">
          <h2 className="mb-5 text-base font-semibold">Organization profile</h2>
          <DetailFields
            fields={[
              { label: "Organization", value: record.name },
              { label: "Contact", value: record.contact },
              { label: "Email", value: record.email },
              { label: "City", value: record.city },
              { label: "Registered", value: formatDate(record.joined) },
            ]}
          />
          <h3 className="mt-6 text-xs font-medium text-muted-foreground">
            About
          </h3>
          <p className="mt-1 text-sm leading-relaxed">{record.description}</p>
          <Link
            href={`/events?organizer=${encodeURIComponent(record.name)}`}
            className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand"
          >
            View organizer events <ArrowRight className="size-4" />
          </Link>
        </Card>
        <Card className="p-5">
          <h2 className="text-base font-semibold">Account review</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Review registration or manage access to the organizer workspace.
            Changes do not cascade to listings in this UI preview.
          </p>
          {record.lastReason && (
            <div className="mt-4 rounded-xl bg-muted p-3">
              <p className="text-xs font-medium text-muted-foreground">
                Last decision · preview
              </p>
              <p className="mt-1 break-words text-sm">{record.lastReason}</p>
            </div>
          )}
          <div className="mt-4 flex flex-col gap-2">
            {actions.map((item) => (
              <Button
                key={item}
                disabled={!preview || unavailable}
                variant={item === "active" ? "primary" : "danger"}
                onClick={() => setAction(item)}
              >
                {actionLabel(item)}
              </Button>
            ))}
            {!actions.length && (
              <p className="text-xs text-muted-foreground">
                No further review actions for this status.
              </p>
            )}
          </div>
        </Card>
      </div>
      {action && (
        <ConfirmAction
          title={actionLabel(action)}
          description={`Review the account decision for ${record.name}.`}
          confirmLabel={actionLabel(action)}
          danger={action !== "active"}
          onClose={() => setAction(null)}
          onConfirm={(reason) => changeStatus(record.id, action, reason)}
        />
      )}
    </>
  );
}
