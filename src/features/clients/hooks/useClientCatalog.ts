"use client";
import { useContext } from "react";
import { ClientCatalogContext } from "../components/ClientCatalogProvider";
export function useClientCatalog() {
  const context = useContext(ClientCatalogContext);
  if (!context) throw new Error("ClientCatalogProvider is required");
  return context;
}
