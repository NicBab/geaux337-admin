export type ClientStatus = "active" | "suspended";
export type ClientAccount = {
  id: string;
  name: string;
  email: string;
  city: string;
  provider: string;
  status: ClientStatus;
  joined: string;
  lastActive: string;
  savedEvents: number;
  eventViews: number;
  lastReason?: string;
};
