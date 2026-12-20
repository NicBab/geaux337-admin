export type OrganizerStatus = "pending" | "active" | "rejected" | "suspended";
export type OrganizerAccount = {
  id: string;
  name: string;
  contact: string;
  email: string;
  city: string;
  status: OrganizerStatus;
  joined: string;
  description: string;
  lastReason?: string;
};
