import "server-only";
import { readFile } from "node:fs/promises";
import path from "node:path";
import {
  readDevelopmentCatalog,
  type DevelopmentCatalog,
} from "@/lib/development-catalog";
import { isPromotionPlan } from "../event-promotions";
import type { AdminEvent } from "../events.types";
type Fixture = Omit<AdminEvent, "image_url"> & { image_file: string };
function isEvent(value: unknown): value is Fixture {
  if (typeof value !== "object" || value === null) return false;
  const r = value as Record<string, unknown>;
  return (
    [
      "id",
      "title",
      "description",
      "organizerId",
      "organizerName",
      "start_time",
      "end_time",
      "venue_name",
      "address",
      "city",
      "age_info",
      "submitted",
    ].every((k) => typeof r[k] === "string") &&
    [
      "music",
      "food",
      "festivals",
      "family",
      "sports",
      "arts",
      "nightlife",
    ].includes(String(r.category)) &&
    [
      "draft",
      "pending_review",
      "published",
      "cancelled",
      "rejected",
      "unpublished",
      "passed",
      "archived",
    ].includes(String(r.status)) &&
    ["none", "external", "native"].includes(String(r.ticket_mode)) &&
    (r.max_per_order === undefined ||
      (typeof r.max_per_order === "number" &&
        Number.isSafeInteger(r.max_per_order) &&
        r.max_per_order >= 1 &&
        r.max_per_order <= 100)) &&
    (r.promotion_plan === undefined || isPromotionPlan(r.promotion_plan)) &&
    ["price", "views", "saves", "ticket_clicks"].every(
      (k) => typeof r[k] === "number" && Number.isFinite(r[k]),
    ) &&
    ["capacity", "remaining"].every(
      (k) =>
        r[k] === undefined ||
        (typeof r[k] === "number" && Number.isFinite(r[k])),
    ) &&
    ["lastReason", "ticket_url", "website_url"].every(
      (k) => r[k] === undefined || typeof r[k] === "string",
    ) &&
    typeof r.image_file === "string" &&
    /^preview-[a-z-]+\.jpg$/.test(r.image_file)
  );
}
export async function getEventCatalog(): Promise<
  DevelopmentCatalog<AdminEvent> & { generatedAt: number }
> {
  const generatedAt = Date.now();
  if (process.env.NODE_ENV !== "development")
    return { generatedAt, records: [], preview: false, unavailable: true };
  const catalog = await readDevelopmentCatalog("events.json", isEvent);
  if (!catalog.preview || catalog.unavailable)
    return {
      generatedAt,
      records: [],
      preview: catalog.preview,
      unavailable: true,
    };
  try {
    const records = await Promise.all(
      catalog.records.map(async ({ image_file, ...event }) => ({
        ...event,
        image_url: `data:image/jpeg;base64,${(await readFile(path.join(process.cwd(), "dev", "fixtures", "images", image_file))).toString("base64")}`,
      })),
    );
    return { ...catalog, records, generatedAt };
  } catch {
    return { generatedAt, records: [], preview: true, unavailable: true };
  }
}
