import { StatusBadge, type StatusTone } from "@/components/ui/StatusBadge";
import type { OrganizerStatus } from "../organizers.types";
export const organizerStatuses: Record<
  OrganizerStatus,
  { label: string; tone: StatusTone }
> = {
  active: { label: "Active", tone: "positive" },
  pending: { label: "Awaiting approval", tone: "warning" },
  rejected: { label: "Rejected", tone: "negative" },
  suspended: { label: "Suspended", tone: "negative" },
};
export function OrganizerStatusBadge({ status }: { status: OrganizerStatus }) {
  return <StatusBadge {...organizerStatuses[status]} />;
}
