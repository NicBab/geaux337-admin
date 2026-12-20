import { StatusBadge, type StatusTone } from "@/components/ui/StatusBadge";
import type { EventStatus } from "../events.types";
export const eventStatuses: Record<
  EventStatus,
  { label: string; tone: StatusTone }
> = {
  draft: { label: "Draft", tone: "neutral" },
  pending_review: { label: "In review", tone: "warning" },
  published: { label: "Published", tone: "positive" },
  cancelled: { label: "Cancelled", tone: "neutral" },
  rejected: { label: "Rejected", tone: "negative" },
  unpublished: { label: "Unpublished", tone: "neutral" },
};
export function EventStatusBadge({ status }: { status: EventStatus }) {
  return <StatusBadge {...eventStatuses[status]} />;
}
