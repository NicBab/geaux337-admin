import { StatusBadge } from "@/components/ui/StatusBadge";
import type { ClientStatus } from "../clients.types";
export function ClientStatusBadge({ status }: { status: ClientStatus }) {
  return (
    <StatusBadge
      label={status === "active" ? "Active" : "Suspended"}
      tone={status === "active" ? "positive" : "negative"}
    />
  );
}
