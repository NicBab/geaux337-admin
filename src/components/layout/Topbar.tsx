"use client";
import { UserButton } from "@clerk/nextjs";
import { Menu, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ThemeMenu } from "./ThemeMenu";
const titles: Record<string, string> = {
  "/": "Dashboard",
  "/events": "Events",
  "/ticketing": "Ticketing",
  "/clients": "Clients",
  "/organizers": "Organizers",
  "/analytics": "Analytics",
  "/audit-logs": "Audit logs",
  "/settings": "Settings",
};
export function Topbar({ onMenu }: { onMenu: () => void }) {
  const pathname = usePathname();
  const section = pathname === "/" ? "/" : "/" + pathname.split("/")[1];
  return (
    <header className="sticky top-0 z-30 flex h-[74px] items-center justify-between gap-2 border-b border-border bg-background/95 px-4 backdrop-blur-xl sm:px-7">
      <div className="flex min-w-0 items-center gap-3">
        <button
          type="button"
          onClick={onMenu}
          aria-label="Open menu"
          className="grid size-10 shrink-0 place-items-center rounded-xl border border-border bg-card lg:hidden"
        >
          <Menu className="size-5" />
        </button>
        <p className="truncate text-[15px] font-semibold">
          {titles[section] ?? "Admin"}
        </p>
      </div>
      <div className="flex shrink-0 items-center gap-2">
        <ThemeMenu />
        <UserButton />
        <Link
          href="/settings"
          aria-label="Admin settings"
          className="flex items-center gap-2 rounded-xl border border-border bg-card px-3 py-2.5 text-sm font-medium"
        >
          <ShieldCheck className="size-4 text-brand" />
          <span className="hidden sm:inline">Platform admin</span>
        </Link>
      </div>
    </header>
  );
}
