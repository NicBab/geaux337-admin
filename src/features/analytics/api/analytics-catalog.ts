import "server-only";
import { readDevelopmentCatalog } from "@/lib/development-catalog";
import type { ActivityDay } from "../analytics.types";
function isDay(value: unknown): value is ActivityDay {
  if (typeof value !== "object" || value === null) return false;
  const r = value as Record<string, unknown>;
  return (
    typeof r.id === "string" &&
    typeof r.day === "string" &&
    [
      "activeUsers",
      "eventViews",
      "saves",
      "ticketClicks",
      "newRegistrations",
    ].every((k) => typeof r[k] === "number" && Number.isFinite(r[k]))
  );
}
export function getAnalyticsCatalog() {
  return readDevelopmentCatalog("analytics.json", isDay);
}
