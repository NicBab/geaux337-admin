export type AuditEntry = {
  id: string;
  timestamp: string;
  actor: string;
  action: string;
  resource: string;
  domain: "clients" | "organizers" | "events" | "security";
  outcome: "success" | "denied";
  detail: string;
};
