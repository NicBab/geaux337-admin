import { StatusBadge, type StatusTone } from "@/components/ui/StatusBadge";
import type { DirectoryClient } from "../clients.types";
const statuses: Record<
  DirectoryClient["status"],
  { label: string; tone: StatusTone }
> = {
  active: { label: "Active", tone: "positive" },
  banned: { label: "Banned", tone: "negative" },
  locked: { label: "Locked", tone: "warning" },
  deprovisioned: { label: "Deprovisioned", tone: "negative" },
};
export function ClientStatusBadge({
  status,
}: {
  status: DirectoryClient["status"];
}) {
  return <StatusBadge {...statuses[status]} />;
}
