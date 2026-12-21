"use client";
import Link from "next/link";
import { useState } from "react";
import { PageHeading } from "@/components/layout/PageHeading";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { useApplications } from "../hooks/useApplications";
import { applicationRequest } from "../api/applications";
import { ApplicationStatus } from "./ApplicationStatus";
export function ApplicationDetail({ id }: { id: string }) {
  const { records, error, refresh, getToken } = useApplications({ id });
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState("");
  const application = records?.find((r) => r.id === id);
  async function review(approve: boolean) {
    if (busy) return;
    setBusy(true);
    setNotice("");
    try {
      const result = await applicationRequest<{
        status: string;
        smsAccepted?: boolean;
      }>(
        await getToken(),
        "/" + encodeURIComponent(id) + (approve ? "/approve" : "/reject"),
        "POST",
      );
      setNotice(
        approve
          ? result.smsAccepted
            ? "Approved. The SMS provider accepted the activation message."
            : "Approved, but the activation message was not accepted. The applicant can request a new code."
          : "Application rejected.",
      );
      refresh();
    } catch (e) {
      setNotice(e instanceof Error ? e.message : "Review failed.");
      refresh();
    } finally {
      setBusy(false);
    }
  }
  return (
    <>
      <Link href="/organizers" className="text-sm font-semibold text-brand">
        Back to organizers
      </Link>
      <PageHeading
        title={application?.organization ?? "Organizer application"}
        description="Review registration details."
      />
      {notice && (
        <p
          role="status"
          className="mb-4 rounded-xl border border-border bg-card p-4 text-sm"
        >
          {notice}
        </p>
      )}
      {error ? (
        <p role="alert">{error}</p>
      ) : !records ? (
        <p>Loading application…</p>
      ) : !application ? (
        <p>Application not found.</p>
      ) : (
        <Card className="max-w-3xl space-y-5 p-6">
          <ApplicationStatus status={application.status} />
          <dl className="grid gap-5 sm:grid-cols-2">
            <div>
              <dt className="text-xs text-muted-foreground">Contact email</dt>
              <dd className="mt-1 break-all text-sm">
                {application.contactEmail}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-muted-foreground">Event focus</dt>
              <dd className="mt-1 text-sm">{application.eventFocus}</dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="text-xs text-muted-foreground">
                Additional information
              </dt>
              <dd className="mt-1 whitespace-pre-wrap text-sm">
                {application.message || "None"}
              </dd>
            </div>
          </dl>
          {application.status === "PENDING" && (
            <div className="flex flex-wrap gap-2">
              <Button disabled={busy} onClick={() => void review(true)}>
                Approve and send SMS
              </Button>
              <Button
                variant="danger"
                disabled={busy}
                onClick={() => void review(false)}
              >
                Reject
              </Button>
            </div>
          )}
        </Card>
      )}
    </>
  );
}
