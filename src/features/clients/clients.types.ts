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

export type DirectoryClient = {
  id: string;
  username: string | null;
  name: string | null;
  email: string | null;
  emailVerified: boolean;
  phone: string | null;
  phoneVerified: boolean;
  connectedAccounts: string[];
  status: "active" | "banned" | "locked" | "deprovisioned";
  joined: string;
  lastActive: string | null;
};

export type ClientDirectoryPage = {
  clients: DirectoryClient[];
  total: number;
  page: number;
  pageSize: number;
};
