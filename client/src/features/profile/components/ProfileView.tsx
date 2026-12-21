"use client";
import { adminUrl, organizerUrl } from "@/config/auth";
import type { OrganizerStatus } from "@/features/auth/api/organizer-access";
import { useState } from "react";
import Link from "next/link";
import {
  ChevronRight,
  ExternalLink,
  Globe,
  Heart,
  LogIn,
  Megaphone,
  ShieldCheck,
  UserPlus,
} from "lucide-react";
import PageHeader from "@/components/layout/PageHeader";
import ThemeSelector from "./ThemeSelector";
import InviteFriendSheet from "./InviteFriendSheet";

export function ProfileView({
  name = "Neighbor",
  contact = "Browse Geaux337",
  signedIn = false,
  status,
  statusMessage,
  platformAdmin = false,
  onRetryAccess,
  onSignOut,
  onManageAccount,
}: {
  name?: string;
  contact?: string;
  signedIn?: boolean;
  status?: OrganizerStatus;
  statusMessage?: string;
  platformAdmin?: boolean;
  onRetryAccess?: () => void;
  onSignOut?: () => void;
  onManageAccount?: () => void;
}) {
  const organizerStatus = signedIn ? status : null;
  const organizer =
    organizerStatus === "ACTIVE"
      ? {
          href: organizerUrl,
          title: "View organizer dashboard",
          description: "Manage your events",
        }
      : organizerStatus === "APPROVED"
        ? {
            href: "/organizer/activate",
            title: "Activate organizer access",
            description: "Enter your approval code",
          }
        : organizerStatus === "PENDING"
          ? {
              href: "/organizer",
              title: "Application pending",
              description: "Your application is under review",
            }
          : organizerStatus === "REJECTED"
            ? {
                href: "/organizer",
                title: "Application reviewed",
                description: "Your application was not approved",
              }
            : {
                href: signedIn ? "/organizer" : "/login",
                title: "Become an organizer",
                description: "Host your own events on Geaux337",
              };
  const [inviteOpen, setInviteOpen] = useState(false);
  return (
    <div>
      <PageHeader title="Profile" />

      <div className="px-5 pt-6">
        <div className="flex items-center gap-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-brand/10 text-[19px] font-semibold text-brand">
            {name.charAt(0).toUpperCase()}
          </div>
          <div className="min-w-0">
            <p className="truncate text-[17px] font-semibold tracking-[-0.02em]">
              {name}
            </p>
            <p className="mt-0.5 truncate text-[13px] text-muted-foreground">
              {contact}
            </p>
          </div>
        </div>

        <div className="mt-7 space-y-3">
          {signedIn && platformAdmin && !statusMessage && (
            <a
              href={adminUrl}
              className="flex items-center gap-3.5 rounded-[20px] border border-brand/25 bg-brand/10 px-4 py-4 transition-colors active:bg-brand/15"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand/15 text-brand">
                <ShieldCheck className="h-[18px] w-[18px]" strokeWidth={2} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-[14.5px] font-semibold">
                  View admin dashboard
                </span>
                <span className="mt-0.5 block text-[12.5px] text-muted-foreground">
                  Manage the Geaux337 platform
                </span>
              </span>
              <ChevronRight
                className="h-4 w-4 shrink-0 text-brand"
                strokeWidth={2.2}
              />
            </a>
          )}
          {signedIn && statusMessage ? (
            <div className="rounded-[20px] border border-border p-4 text-sm text-muted-foreground">
              <p role="status">{statusMessage}</p>
              {onRetryAccess && (
                <button
                  type="button"
                  onClick={onRetryAccess}
                  className="mt-2 font-semibold text-brand"
                >
                  Try again
                </button>
              )}
            </div>
          ) : (
            <Link
              href={organizer.href}
              prefetch={false}
              className="flex items-center gap-3.5 rounded-[20px] border border-brand/25 bg-brand/10 px-4 py-4 transition-colors active:bg-brand/15"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand/15 text-brand">
                <Megaphone className="h-[18px] w-[18px]" strokeWidth={2} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-[14.5px] font-semibold">
                  {organizer.title}
                </span>
                <span className="mt-0.5 block text-[12.5px] text-muted-foreground">
                  {organizer.description}
                </span>
              </span>
              <ChevronRight
                className="h-4 w-4 shrink-0 text-brand"
                strokeWidth={2.2}
              />
            </Link>
          )}
        </div>

        <div className="mt-4 overflow-hidden rounded-[20px] border border-border bg-card">
          <Link
            href="/saved"
            className="flex items-center gap-3 px-4 py-3.5 active:bg-foreground/[0.03]"
          >
            <Heart className="h-[18px] w-[18px] text-brand" strokeWidth={2} />
            <span className="flex-1 text-[14.5px]">Saved events</span>
            <ChevronRight
              className="h-4 w-4 text-foreground/25"
              strokeWidth={2.2}
            />
          </Link>
          <div className="ml-4 h-px bg-border" />
          <button
            type="button"
            onClick={() => setInviteOpen(true)}
            className="flex w-full items-center gap-3 px-4 py-3.5 text-left active:bg-foreground/[0.03]"
          >
            <UserPlus
              className="h-[18px] w-[18px] text-brand"
              strokeWidth={2}
            />
            <span className="flex-1 text-[14.5px]">Invite a friend</span>
            <ChevronRight
              className="h-4 w-4 text-foreground/25"
              strokeWidth={2.2}
            />
          </button>
          <div className="ml-4 h-px bg-border" />
          <a
            href="https://geaux337.com"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-3 px-4 py-3.5 active:bg-foreground/[0.03]"
          >
            <Globe className="h-[18px] w-[18px] text-brand" strokeWidth={2} />
            <span className="flex-1 text-[14.5px]">geaux337.com</span>
            <ExternalLink
              className="h-4 w-4 text-foreground/25"
              strokeWidth={2}
            />
          </a>
        </div>

        <div className="mt-7">
          <h2 className="px-1 pb-2 text-[10.5px] font-semibold uppercase tracking-[0.1em] text-muted-foreground">
            Appearance
          </h2>
          <ThemeSelector />
          <p className="mt-2 px-1 text-[12px] leading-relaxed text-muted-foreground">
            System follows your device&apos;s light and dark setting.
          </p>
        </div>

        {signedIn ? (
          <div className="mt-6 space-y-3">
            <button
              type="button"
              onClick={onManageAccount}
              className="w-full rounded-[20px] border border-border bg-card py-3.5 text-[14.5px] font-medium text-brand"
            >
              Manage account
            </button>
            <button
              type="button"
              onClick={onSignOut}
              className="w-full rounded-[20px] border border-border bg-card py-3.5 text-[14.5px] font-medium text-brand"
            >
              Sign out
            </button>
          </div>
        ) : (
          <Link
            href="/login"
            className="mt-6 flex w-full items-center justify-center gap-2 rounded-[20px] border border-border bg-card py-3.5 text-[14.5px] font-medium text-brand active:bg-foreground/[0.03]"
          >
            <LogIn className="h-[17px] w-[17px]" strokeWidth={2} />
            Sign in
          </Link>
        )}
        <p className="mt-8 text-center text-[11.5px] text-muted-foreground">
          Geaux337 · Lafayette, Louisiana
        </p>

        <InviteFriendSheet open={inviteOpen} onOpenChange={setInviteOpen} />
      </div>
    </div>
  );
}
