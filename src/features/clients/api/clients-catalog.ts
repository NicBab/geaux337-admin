import "server-only";
import { readDevelopmentCatalog } from "@/lib/development-catalog";
import type { ClientAccount } from "../clients.types";
function isClient(value: unknown): value is ClientAccount {
  if (typeof value !== "object" || value === null) return false;
  const r = value as Record<string, unknown>;
  return (
    ["id", "name", "email", "city", "provider", "joined", "lastActive"].every(
      (k) => typeof r[k] === "string",
    ) &&
    ["active", "suspended"].includes(String(r.status)) &&
    ["savedEvents", "eventViews"].every(
      (k) => typeof r[k] === "number" && Number.isFinite(r[k]),
    ) &&
    (r.lastReason === undefined || typeof r.lastReason === "string")
  );
}
export function getClientCatalog() {
  return readDevelopmentCatalog("clients.json", isClient);
}
