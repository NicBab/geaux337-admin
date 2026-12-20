import "server-only";
import { readDevelopmentCatalog } from "@/lib/development-catalog";
import type { AuditEntry } from "../audit-logs.types";
function isEntry(value: unknown): value is AuditEntry {
  if (typeof value !== "object" || value === null) return false;
  const r = value as Record<string, unknown>;
  return (
    ["id", "timestamp", "actor", "action", "resource", "detail"].every(
      (k) => typeof r[k] === "string",
    ) &&
    ["clients", "organizers", "events", "security"].includes(
      String(r.domain),
    ) &&
    ["success", "denied"].includes(String(r.outcome))
  );
}
export function getAuditLogsCatalog() {
  return readDevelopmentCatalog("audit-logs.json", isEntry);
}
