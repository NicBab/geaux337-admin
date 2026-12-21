import type { Application } from "../api/applications";
export function ApplicationStatus({
  status,
}: {
  status: Application["status"];
}) {
  const labels = {
    PENDING: "Pending review",
    APPROVED: "Awaiting activation",
    ACTIVE: "Active",
    REJECTED: "Rejected",
  };
  const color =
    status === "ACTIVE"
      ? "bg-green-500/10 text-green-600"
      : status === "REJECTED"
        ? "bg-destructive/10 text-destructive"
        : "bg-amber-500/10 text-amber-700 dark:text-amber-400";
  return (
    <span
      className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${color}`}
    >
      {labels[status]}
    </span>
  );
}
