"use client";
import { Users } from "lucide-react";
import { MetricCard } from "@/components/ui/MetricCard";
import { useClientCatalog } from "../hooks/useClientCatalog";
export function ClientOverview() {
  const { records, unavailable } = useClientCatalog();
  const active = records.filter((r) => r.status === "active").length;
  return (
    <MetricCard
      label="Consumer accounts"
      value={unavailable ? null : records.length}
      icon={Users}
      caption={
        unavailable
          ? "Not connected"
          : `${active} active accounts · sample catalog`
      }
    />
  );
}
