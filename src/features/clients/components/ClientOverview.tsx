"use client";
import { Users } from "lucide-react";
import { MetricCard } from "@/components/ui/MetricCard";
import { useClients } from "../hooks/useClients";
export function ClientOverview() {
  const { total, error } = useClients();
  return (
    <MetricCard
      label="Consumer accounts"
      value={total ?? null}
      icon={Users}
      caption={
        error
          ? "Directory unavailable"
          : total === undefined
            ? "Loading accounts…"
            : "Registered Clerk accounts"
      }
    />
  );
}
