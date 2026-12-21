"use client";
import { useAuth, useClerk, useUser } from "@clerk/nextjs";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import {
  organizerRequest,
  type Access,
} from "@/features/auth/api/organizer-access";
import { ProfileView } from "./ProfileView";

export function ConnectedProfile() {
  const { isLoaded, isSignedIn, user } = useUser();
  const { getToken, sessionId } = useAuth();
  const clerk = useClerk();
  const router = useRouter();
  const [revision, setRevision] = useState(0);
  const [access, setAccess] = useState<{
    userId: string;
    sessionId: string;
    revision: number;
    data?: Access;
    error?: string;
  } | null>(null);
  const userId = user?.id;
  useEffect(() => {
    if (!userId || !sessionId) return;
    let cancelled = false;
    void getToken()
      .then((token) => organizerRequest<Access>(token, "access"))
      .then((data) => {
        if (!cancelled) setAccess({ userId, sessionId, revision, data });
      })
      .catch(() => {
        if (!cancelled)
          setAccess({
            userId,
            sessionId,
            revision,
            error: "Dashboard access is temporarily unavailable.",
          });
      });
    return () => {
      cancelled = true;
    };
  }, [getToken, userId, sessionId, revision]);
  useEffect(() => {
    if (!userId || !sessionId) return;
    function refresh() {
      if (document.visibilityState === "visible") {
        setRevision((value) => value + 1);
      }
    }
    window.addEventListener("focus", refresh);
    return () => window.removeEventListener("focus", refresh);
  }, [userId, sessionId]);
  if (!isLoaded)
    return (
      <p className="p-6 text-sm text-muted-foreground">Loading profile…</p>
    );
  if (!isSignedIn) return <ProfileView />;
  const current =
    access &&
    access.userId === userId &&
    access.sessionId === sessionId &&
    access.revision === revision
      ? access
      : null;
  return (
    <ProfileView
      name={
        user.username?.trim() ||
        user.fullName?.trim() ||
        user.primaryEmailAddress?.emailAddress ||
        "Geaux337 member"
      }
      contact={
        user.primaryPhoneNumber?.phoneNumber ??
        user.primaryEmailAddress?.emailAddress ??
        "Geaux337 member"
      }
      signedIn
      status={current?.data?.organizerStatus}
      platformAdmin={current?.data?.platformAdmin === true}
      statusMessage={
        current?.error ?? (!current ? "Loading dashboard access…" : undefined)
      }
      onRetryAccess={
        current?.error ? () => setRevision((value) => value + 1) : undefined
      }
      onSignOut={() => void clerk.signOut({ redirectUrl: "/" })}
      onManageAccount={() => router.push("/profile/account")}
    />
  );
}
