export type ActivityDay = {
  id: string;
  day: string;
  activeUsers: number;
  eventViews: number;
  saves: number;
  ticketClicks: number;
  newAccounts: number;
};
export type ActivityMetric =
  "activeUsers" | "eventViews" | "saves" | "ticketClicks" | "newAccounts";

export type AnalyticsCatalog = { records: ActivityDay[]; unavailable: boolean };
