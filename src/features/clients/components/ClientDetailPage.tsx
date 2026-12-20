"use client";
import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Eye, Heart } from "lucide-react";
import { PageHeading } from "@/components/layout/PageHeading";
import { Card } from "@/components/ui/Card";
import { Button, buttonClass } from "@/components/ui/Button";
import { DetailFields } from "@/components/ui/DetailFields";
import { MetricCard } from "@/components/ui/MetricCard";
import { ConfirmAction } from "@/components/ui/ConfirmAction";
import { formatDate } from "@/lib/dates";
import { useClientCatalog } from "../hooks/useClientCatalog";
import { ClientStatusBadge } from "./ClientStatusBadge";
import type { ClientStatus } from "../clients.types";
export function ClientDetailPage({ id }: { id: string }) {
  const { records, preview, unavailable, changeStatus } = useClientCatalog();
  const record = records.find((r) => r.id === id);
  const [action, setAction] = useState<ClientStatus | null>(null);
  if (!record)
    return (
      <>
        <PageHeading
          title="Client unavailable"
          description="This account is not available in the current catalog."
        />
        <Link href="/clients" className={buttonClass("outline")}>
          Back to clients
        </Link>
      </>
    );
  const label = action === "suspended" ? "Suspend client" : "Reinstate client";
  return (
    <>
      <Link
        href="/clients"
        className="mb-4 inline-flex items-center gap-2 text-sm font-medium text-brand"
      >
        <ArrowLeft className="size-4" />
        All clients
      </Link>
      <PageHeading
        title={record.name}
        description={record.email}
        actions={<ClientStatusBadge status={record.status} />}
      />
      <div className="grid gap-5 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
        <Card className="p-5">
          <h2 className="mb-5 text-base font-semibold">Account information</h2>
          <DetailFields
            fields={[
              { label: "Name", value: record.name },
              { label: "Email", value: record.email },
              { label: "City", value: record.city },
              { label: "Sign-in provider", value: record.provider },
              { label: "Joined", value: formatDate(record.joined) },
              { label: "Last active", value: formatDate(record.lastActive) },
            ]}
          />
        </Card>
        <Card className="p-5">
          <h2 className="text-base font-semibold">Account access</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Suspend or restore access to the consumer app. Actual account
            enforcement will be handled by the server.
          </p>
          {record.lastReason && (
            <div className="mt-4 rounded-xl bg-muted p-3">
              <p className="text-xs font-medium text-muted-foreground">
                Last decision · preview
              </p>
              <p className="mt-1 break-words text-sm">{record.lastReason}</p>
            </div>
          )}
          <Button
            className="mt-4 w-full"
            variant={record.status === "active" ? "danger" : "primary"}
            disabled={!preview || unavailable}
            onClick={() =>
              setAction(record.status === "active" ? "suspended" : "active")
            }
          >
            {record.status === "active" ? "Suspend client" : "Reinstate client"}
          </Button>
        </Card>
      </div>
      <h2 className="mb-3 mt-6 text-base font-semibold">Activity</h2>
      <div className="grid grid-cols-2 gap-4">
        <MetricCard
          label="Event views"
          value={record.eventViews}
          icon={Eye}
          caption="Sample activity"
        />
        <MetricCard
          label="Saved events"
          value={record.savedEvents}
          icon={Heart}
          iconClass="bg-ember/10 text-ember"
          caption="Sample activity"
        />
      </div>
      {action && (
        <ConfirmAction
          title={label}
          description={`Review the access change for ${record.name}.`}
          confirmLabel={label}
          danger={action === "suspended"}
          onClose={() => setAction(null)}
          onConfirm={(reason) => changeStatus(record.id, action, reason)}
        />
      )}
    </>
  );
}
