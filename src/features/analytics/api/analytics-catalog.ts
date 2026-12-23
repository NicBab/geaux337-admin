import "server-only";
import { auth } from "@clerk/nextjs/server";
import { apiUrl, clerkConfigured } from "@/config/auth";
import type { ActivityDay, AnalyticsCatalog } from "../analytics.types";

function isDay(value: unknown): value is ActivityDay {
  if (typeof value !== "object" || value === null) return false;
  const r = value as Record<string, unknown>;
  return (
    typeof r.id === "string" &&
    typeof r.day === "string" &&
    Number.isFinite(Date.parse(r.day)) &&
    ["activeUsers", "eventViews", "saves", "ticketClicks", "newAccounts"].every(
      (key) =>
        typeof r[key] === "number" &&
        Number.isSafeInteger(r[key]) &&
        r[key] >= 0,
    )
  );
}

export async function getAnalyticsCatalog(): Promise<AnalyticsCatalog> {
  try {
    if (!clerkConfigured) throw new Error("Authentication unavailable");
    const { getToken, userId } = await auth();
    if (!userId) throw new Error("Sign in required");
    const token = await getToken();
    if (!token) throw new Error("Sign in required");
    const response = await fetch(
      apiUrl + "/api/v1/events/admin/analytics?days=14",
      {
        headers: { Authorization: "Bearer " + token },
        cache: "no-store",
        signal: AbortSignal.timeout(12000),
      },
    );
    if (!response.ok) throw new Error("Analytics unavailable");
    const data: { records?: unknown } = await response.json();
    if (
      !Array.isArray(data.records) ||
      data.records.length !== 14 ||
      !data.records.every(isDay)
    )
      throw new Error("Invalid analytics response");
    return { records: data.records, unavailable: false };
  } catch {
    return { records: [], unavailable: true };
  }
}
