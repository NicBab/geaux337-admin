"use client";
import { createContext, useState, type ReactNode } from "react";
import type { DevelopmentCatalog } from "@/lib/development-catalog";
import { eventPhase } from "@/lib/dates";
import { useEventClock } from "../hooks/useEventClock";
import { isPromotionPlan } from "../event-promotions";
import type { AdminEvent, EventStatus, PromotionPlanId } from "../events.types";
type ContextValue = DevelopmentCatalog<AdminEvent> & {
  changeStatus: (id: string, status: EventStatus, reason: string) => void;
  updatePromotionPlan: (id: string, plan: PromotionPlanId) => boolean;
  addPreviewEvent: (event: AdminEvent) => boolean;
};
export const EventCatalogContext = createContext<ContextValue | null>(null);
function allowed(row: AdminEvent, status: EventStatus, now: number): boolean {
  if (row.status === "published" && eventPhase(row, now) === "archived")
    return false;
  if (row.ticket_mode === "native" && status === "published") return false;
  return (
    (row.status === "pending_review" &&
      (status === "published" || status === "rejected")) ||
    ((row.status === "published" || row.status === "passed") &&
      (status === "rejected" || status === "unpublished"))
  );
}
export function EventCatalogProvider({
  catalog,
  initialNow,
  children,
}: {
  catalog: DevelopmentCatalog<AdminEvent>;
  initialNow: number;
  children: ReactNode;
}) {
  const [records, setRecords] = useState(catalog.records);
  const now = useEventClock(initialNow);
  const displayRecords: AdminEvent[] = records.map((record) => {
    if (record.status !== "published") return record;
    const phase = eventPhase(record, now);
    return phase === "upcoming" ? record : { ...record, status: phase };
  });
  function changeStatus(id: string, status: EventStatus, reason: string) {
    if (!catalog.preview || catalog.unavailable || !reason.trim()) return;
    setRecords((previous) =>
      previous.map((row) =>
        row.id === id && allowed(row, status, now)
          ? { ...row, status, lastReason: reason.trim() }
          : row,
      ),
    );
  }
  function addPreviewEvent(event: AdminEvent): boolean {
    if (
      !catalog.preview ||
      catalog.unavailable ||
      !event.id.startsWith("preview-") ||
      event.organizerId !== null ||
      !["draft", "published"].includes(event.status) ||
      (event.status === "published" && event.ticket_mode === "native")
    )
      return false;
    setRecords((previous) => [event, ...previous]);
    return true;
  }
  function updatePromotionPlan(id: string, plan: PromotionPlanId): boolean {
    const record = displayRecords.find((row) => row.id === id);
    if (
      !catalog.preview ||
      catalog.unavailable ||
      !isPromotionPlan(plan) ||
      !record ||
      !["draft", "published", "pending_review"].includes(record.status)
    )
      return false;
    setRecords((previous) =>
      previous.map((row) =>
        row.id === id
          ? { ...row, promotion_plan: plan === "standard" ? undefined : plan }
          : row,
      ),
    );
    return true;
  }
  return (
    <EventCatalogContext.Provider
      value={{
        ...catalog,
        records: displayRecords,
        changeStatus,
        addPreviewEvent,
        updatePromotionPlan,
      }}
    >
      {children}
    </EventCatalogContext.Provider>
  );
}
