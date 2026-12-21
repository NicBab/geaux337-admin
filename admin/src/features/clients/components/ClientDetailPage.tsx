"use client";
import Link from "next/link";
import { ArrowLeft, Eye, Heart } from "lucide-react";
import { PageHeading } from "@/components/layout/PageHeading";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { DetailFields } from "@/components/ui/DetailFields";
import { MetricCard } from "@/components/ui/MetricCard";
import { formatDate } from "@/lib/dates";
import { useClients } from "../hooks/useClients";
import { ClientStatusBadge } from "./ClientStatusBadge";

export function ClientDetailPage({ id }: { id: string }) {
  const { records, error, refresh } = useClients({ id });
  const record = records?.[0];
  return (
    <>
      <Link
        href="/clients"
        className="mb-4 inline-flex items-center gap-2 text-sm font-medium text-brand"
      >
        <ArrowLeft className="size-4" />
        All clients
      </Link>
      {error ? (
        <Card className="p-5">
          <p role="alert" className="text-sm text-destructive">
            {error}
          </p>
          <Button className="mt-3" variant="outline" onClick={refresh}>
            Retry
          </Button>
        </Card>
      ) : !record ? (
        <Card className="p-5 text-sm">Loading account…</Card>
      ) : (
        <>
          <PageHeading
            title={
              record.username ||
              record.name ||
              record.phone ||
              record.email ||
              "Unnamed account"
            }
            description={
              record.name ||
              record.phone ||
              record.email ||
              "Registered account"
            }
            actions={<ClientStatusBadge status={record.status} />}
          />
          <div className="grid gap-5 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
            <Card className="p-5">
              <h2 className="mb-5 text-base font-semibold">
                Account information
              </h2>
              <DetailFields
                fields={[
                  { label: "Username", value: record.username },
                  { label: "Name", value: record.name },
                  {
                    label: "Phone",
                    value: record.phone
                      ? record.phone +
                        (record.phoneVerified ? " · Verified" : " · Unverified")
                      : null,
                  },
                  {
                    label: "Email",
                    value: record.email
                      ? record.email +
                        (record.emailVerified ? " · Verified" : " · Unverified")
                      : null,
                  },
                  {
                    label: "Connected accounts",
                    value: record.connectedAccounts.join(", ") || "None",
                  },
                  { label: "Joined", value: formatDate(record.joined) },
                  {
                    label: "Last active",
                    value: record.lastActive
                      ? formatDate(record.lastActive)
                      : null,
                  },
                ]}
              />
            </Card>
            <Card className="p-5">
              <h2 className="mb-3 text-base font-semibold">Account access</h2>
              <ClientStatusBadge status={record.status} />
              <p className="mt-3 text-sm text-muted-foreground">
                Account status is read directly from Clerk. Suspension and
                reinstatement will be connected in the account-management
                module.
              </p>
            </Card>
          </div>
          <h2 className="mb-3 mt-6 text-base font-semibold">Activity</h2>
          <div className="grid grid-cols-2 gap-4">
            <MetricCard
              label="Event views"
              value={null}
              icon={Eye}
              caption="Not connected"
            />
            <MetricCard
              label="Saved events"
              value={null}
              icon={Heart}
              iconClass="bg-ember/10 text-ember"
              caption="Not connected"
            />
          </div>
        </>
      )}
    </>
  );
}
