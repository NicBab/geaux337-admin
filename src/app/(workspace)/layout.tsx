import type { ReactNode } from "react";
import { WorkspaceShell } from "@/components/layout/WorkspaceShell";
import { ClientCatalogProvider } from "@/features/clients/components/ClientCatalogProvider";
import { OrganizerCatalogProvider } from "@/features/organizers/components/OrganizerCatalogProvider";
import { EventCatalogProvider } from "@/features/events/components/EventCatalogProvider";
import { getClientCatalog } from "@/features/clients/api/clients-catalog";
import { getOrganizerCatalog } from "@/features/organizers/api/organizers-catalog";
import { getEventCatalog } from "@/features/events/api/events-catalog";
export default async function Layout({ children }: { children: ReactNode }) {
  const [clients, organizers, events] = await Promise.all([
    getClientCatalog(),
    getOrganizerCatalog(),
    getEventCatalog(),
  ]);
  return (
    <ClientCatalogProvider catalog={clients}>
      <OrganizerCatalogProvider catalog={organizers}>
        <EventCatalogProvider catalog={events}>
          <WorkspaceShell preview={events.preview}>{children}</WorkspaceShell>
        </EventCatalogProvider>
      </OrganizerCatalogProvider>
    </ClientCatalogProvider>
  );
}
