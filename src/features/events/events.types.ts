export type EventStatus =
  | "draft"
  | "pending_review"
  | "published"
  | "cancelled"
  | "rejected"
  | "unpublished";
export type EventCategory =
  "music" | "food" | "festivals" | "family" | "sports" | "arts" | "nightlife";
export type TicketMode = "none" | "external" | "native";
export type AdminEvent = {
  id: string;
  title: string;
  description: string;
  category: EventCategory;
  status: EventStatus;
  organizerId: string;
  organizerName: string;
  start_time: string;
  end_time: string;
  venue_name: string;
  address: string;
  city: string;
  age_info: string;
  price: number;
  ticket_mode: TicketMode;
  ticket_url?: string;
  capacity?: number;
  remaining?: number;
  image_url?: string;
  views: number;
  saves: number;
  ticket_clicks: number;
  submitted: string;
  lastReason?: string;
};
