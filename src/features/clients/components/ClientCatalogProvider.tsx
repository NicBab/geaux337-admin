"use client";
import { createContext, useState, type ReactNode } from "react";
import type { DevelopmentCatalog } from "@/lib/development-catalog";
import type { ClientAccount, ClientStatus } from "../clients.types";
type ContextValue = DevelopmentCatalog<ClientAccount> & {
  changeStatus: (id: string, status: ClientStatus, reason: string) => void;
};
export const ClientCatalogContext = createContext<ContextValue | null>(null);
function allowed(row: ClientAccount, status: ClientStatus): boolean {
  return (
    (row.status === "active" && status === "suspended") ||
    (row.status === "suspended" && status === "active")
  );
}
export function ClientCatalogProvider({
  catalog,
  children,
}: {
  catalog: DevelopmentCatalog<ClientAccount>;
  children: ReactNode;
}) {
  const [records, setRecords] = useState(catalog.records);
  function changeStatus(id: string, status: ClientStatus, reason: string) {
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
    <ClientCatalogContext.Provider
      value={{ ...catalog, records, changeStatus }}
    >
      {children}
    </ClientCatalogContext.Provider>
  );
}
