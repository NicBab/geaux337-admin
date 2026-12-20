const timeZone = "America/Chicago";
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
  return dateFormat.format(new Date(value));
}
export function formatTime(value: string) {
  return timeFormat.format(new Date(value));
}
