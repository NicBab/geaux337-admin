import "server-only";
import { readDevelopmentCatalog } from "@/lib/development-catalog";
import type { OrganizerAccount } from "../organizers.types";
function isOrganizer(value: unknown): value is OrganizerAccount {
  if (typeof value !== "object" || value === null) return false;
  const r = value as Record<string, unknown>;
  return (
    ["id", "name", "contact", "email", "city", "joined", "description"].every(
      (k) => typeof r[k] === "string",
    ) &&
    ["pending", "active", "suspended", "rejected"].includes(String(r.status)) &&
    (r.lastReason === undefined || typeof r.lastReason === "string")
  );
}
export function getOrganizerCatalog() {
  return readDevelopmentCatalog("organizers.json", isOrganizer);
}
