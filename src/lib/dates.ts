import { TZDate } from "@date-fns/tz";
export const EVENT_TIME_ZONE = "America/Chicago";
const timeZone = EVENT_TIME_ZONE;
const dateFormat = new Intl.DateTimeFormat("en-US", {
  timeZone,
  month: "short",
  day: "numeric",
  year: "numeric",
});
const timeFormat = new Intl.DateTimeFormat("en-US", {
  timeZone,
  hour: "numeric",
  minute: "2-digit",
});
export function formatDate(value: string) {
  return value && Number.isFinite(Date.parse(value))
    ? dateFormat.format(new Date(value))
    : "Not scheduled";
}
export function formatTime(value: string) {
  return value && Number.isFinite(Date.parse(value))
    ? timeFormat.format(new Date(value))
    : "—";
}

type EventSchedule = { start_time: string; end_time?: string };
export type EventPhase = "upcoming" | "passed" | "archived";

export function eventPhase(event: EventSchedule, now: number): EventPhase {
  const end = new Date(event.end_time || event.start_time).getTime();
  if (!Number.isFinite(end) || now < end) return "upcoming";
  const localEnd = new TZDate(end, EVENT_TIME_ZONE);
  const archiveAt = new TZDate(
    localEnd.getFullYear(),
    localEnd.getMonth(),
    localEnd.getDate() + 1,
    3,
    0,
    0,
    0,
    EVENT_TIME_ZONE,
  ).getTime();
  return now >= archiveAt ? "archived" : "passed";
}
