"use client";
import Link from "next/link";
import { useAuth, useUser } from "@clerk/nextjs";
import { useEffect, useState } from "react";
import {
  organizerRequest,
  type Access,
} from "@/features/auth/api/organizer-access";
import { organizerUrl } from "@/config/auth";
import OrganizerForm from "./OrganizerForm";

export function OrganizerApplication() {
  const { isLoaded, isSignedIn, user } = useUser();
  const { getToken } = useAuth();
  const [result, setResult] = useState<{
    userId: string;
    data?: Access;
    error?: string;
  } | null>(null);
  const userId = user?.id;
  useEffect(() => {
    if (!userId) return;
    let cancelled = false;
    void getToken()
      .then((token) => organizerRequest<Access>(token, "access"))
      .then((data) => {
        if (!cancelled) setResult({ userId, data });
      })
      .catch(() => {
        if (!cancelled)
          setResult({
            userId,
            error: "Unable to load your application. Please try again.",
          });
      });
    return () => {
      cancelled = true;
    };
  }, [userId, getToken]);
  const current = result?.userId === userId ? result : null;
  if (!isLoaded) return <p className="mt-6 text-sm">Loading…</p>;
  if (!isSignedIn)
    return (
      <Link className="mt-6 block text-brand" href="/login">
        Sign in to apply
      </Link>
    );
  if (!current?.data)
    return (
      <p role="status" className="mt-6 text-sm">
        {current?.error ?? "Loading application…"}
      </p>
    );
  const status = current.data.organizerStatus;
  if (status)
    return (
      <div className="mt-6 rounded-xl border border-border bg-card p-5 text-sm">
        {status === "PENDING" ? (
          "Your organizer application is pending review. We’ll text you when approved."
        ) : status === "APPROVED" ? (
          <Link className="text-brand" href="/organizer/activate">
            Activate organizer access
          </Link>
        ) : status === "ACTIVE" ? (
          <Link className="text-brand" href={organizerUrl}>
            View organizer dashboard
          </Link>
        ) : (
          "Your application was not approved. Contact Geaux337 for help."
        )}
      </div>
    );
  if (user.primaryPhoneNumber?.verification?.status !== "verified")
    return (
      <div className="mt-6 rounded-xl border border-border p-5 text-sm">
        Verify your phone number to receive your organizer approval code.
        <Link
          href="/profile/account"
          className="mt-3 block font-semibold text-brand"
        >
          Manage verified phone
        </Link>
      </div>
    );
  return (
    <OrganizerForm
      email={user.primaryEmailAddress?.emailAddress ?? ""}
      submit={async (form) => {
        const response = await organizerRequest<{
          application: { status: Exclude<Access["organizerStatus"], null> };
        }>(await getToken(), "apply", form);
        setResult({
          userId: user.id,
          data: {
            ...current.data!,
            organizerStatus: response.application.status,
          },
        });
      }}
    />
  );
}
