import { AuditLogPage } from "@/features/audit-logs/components/AuditLogPage";
import { getAuditLogsCatalog } from "@/features/audit-logs/api/audit-logs-catalog";
export const metadata = { title: "Audit logs" };
export default async function Page() {
  return <AuditLogPage catalog={await getAuditLogsCatalog()} />;
}
