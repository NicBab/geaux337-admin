"use client";
import { createContext, useState, type ReactNode } from "react";
import type { DevelopmentCatalog } from "@/lib/development-catalog";
import type { OrganizerAccount, OrganizerStatus } from "../organizers.types";
type ContextValue = DevelopmentCatalog<OrganizerAccount> & {
  changeStatus: (id: string, status: OrganizerStatus, reason: string) => void;
};
export const OrganizerCatalogContext = createContext<ContextValue | null>(null);
function allowed(row: OrganizerAccount, status: OrganizerStatus): boolean {
  return (
    (row.status === "pending" &&
      (status === "active" || status === "rejected")) ||
    (row.status === "active" && status === "suspended") ||
    (row.status === "suspended" && status === "active")
  );
}
export function OrganizerCatalogProvider({
  catalog,
  children,
}: {
  catalog: DevelopmentCatalog<OrganizerAccount>;
  children: ReactNode;
}) {
  const [records, setRecords] = useState(catalog.records);
  function changeStatus(id: string, status: OrganizerStatus, reason: string) {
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
    <OrganizerCatalogContext.Provider
      value={{ ...catalog, records, changeStatus }}
    >
      {children}
    </OrganizerCatalogContext.Provider>
  );
}
