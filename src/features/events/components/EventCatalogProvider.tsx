"use client";
import { createContext, useState, type ReactNode } from "react";
import type { DevelopmentCatalog } from "@/lib/development-catalog";
import type { AdminEvent, EventStatus } from "../events.types";
type ContextValue = DevelopmentCatalog<AdminEvent> & {
  changeStatus: (id: string, status: EventStatus, reason: string) => void;
};
export const EventCatalogContext = createContext<ContextValue | null>(null);
function allowed(row: AdminEvent, status: EventStatus): boolean {
  if (row.ticket_mode === "native" && status === "published") return false;
  return (
    (row.status === "pending_review" &&
      (status === "published" || status === "rejected")) ||
    (row.status === "published" && status === "unpublished")
  );
}
export function EventCatalogProvider({
  catalog,
  children,
}: {
  catalog: DevelopmentCatalog<AdminEvent>;
  children: ReactNode;
}) {
  const [records, setRecords] = useState(catalog.records);
  function changeStatus(id: string, status: EventStatus, reason: string) {
    if (!catalog.preview || catalog.unavailable || !reason.trim()) return;
    setRecords((previous) =>
      previous.map((row) =>
        row.id === id && allowed(row, status)
          ? { ...row, status, lastReason: reason.trim() }
          : row,
      ),
    );
  }
  return (
    <EventCatalogContext.Provider value={{ ...catalog, records, changeStatus }}>
      {children}
    </EventCatalogContext.Provider>
  );
}
