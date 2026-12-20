export type ActivityDay = {
  id: string;
  day: string;
  activeUsers: number;
  eventViews: number;
  saves: number;
  ticketClicks: number;
  newRegistrations: number;
};
export type ActivityMetric =
  "activeUsers" | "eventViews" | "saves" | "ticketClicks" | "newRegistrations";
