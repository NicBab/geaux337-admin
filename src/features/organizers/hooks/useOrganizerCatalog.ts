"use client";
import { useContext } from "react";
import { OrganizerCatalogContext } from "../components/OrganizerCatalogProvider";
export function useOrganizerCatalog() {
  const context = useContext(OrganizerCatalogContext);
  if (!context) throw new Error("OrganizerCatalogProvider is required");
  return context;
}
