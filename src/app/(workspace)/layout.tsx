import { clientUrl } from "@/config/auth";
import { redirect } from "next/navigation";
import { portalAccess } from "@/features/auth/api/portal-access";
import { PortalAccessNotice } from "@/features/auth/components/PortalAccessNotice";
import type { ReactNode } from "react";
import { WorkspaceShell } from "@/components/layout/WorkspaceShell";
import { EventCatalogProvider } from "@/features/events/components/EventCatalogProvider";
import { getEventCatalog } from "@/features/events/api/events-catalog";
export default async function Layout({ children }: { children: ReactNode }) {
  const access = await portalAccess("admin");
  if (access === "signed-out") redirect(clientUrl + "/login");
  if (access !== "allowed") return <PortalAccessNotice status={access} />;
  const events = await getEventCatalog();
  return (
    <EventCatalogProvider catalog={events} initialNow={events.generatedAt}>
      <WorkspaceShell preview={events.preview}>{children}</WorkspaceShell>
    </EventCatalogProvider>
  );
}
