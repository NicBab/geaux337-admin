import "server-only";
import { readDevelopmentCatalog } from "@/lib/development-catalog";
import type { TicketSalesRecord } from "../tickets.types";

function isRecord(value: unknown): value is TicketSalesRecord {
  if (!value || typeof value !== "object") return false;
  const row = value as Record<string, unknown>;
  return (
    ["id", "eventTitle", "organizerName"].every(
      (key) => typeof row[key] === "string",
    ) &&
    [
      "capacity",
      "sold",
      "checkedIn",
      "refunded",
      "salesCents",
      "refundedCents",
      "platformFeeCents",
    ].every(
      (key) =>
        typeof row[key] === "number" &&
        Number.isSafeInteger(row[key]) &&
        Number(row[key]) >= 0,
    ) &&
    Number(row.platformFeeCents) <= Number(row.salesCents) &&
    Number(row.checkedIn) <= Number(row.sold) &&
    Number(row.sold) <= Number(row.capacity)
  );
}
export async function getTicketSalesCatalog() {
  return readDevelopmentCatalog("ticketing.json", isRecord);
}
