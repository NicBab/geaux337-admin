"use client";
import { useState } from "react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { useEventCatalog } from "../hooks/useEventCatalog";
import type { AdminEvent, PromotionPlanId } from "../events.types";
import { PromotionFields } from "./PromotionFields";

export function EventPromotionPanel({ record }: { record: AdminEvent }) {
  const { preview, unavailable, updatePromotionPlan } = useEventCatalog();
  const current = record.promotion_plan ?? "standard";
  const [plan, setPlan] = useState<PromotionPlanId>(current);
  const [notice, setNotice] = useState("");
  const editable =
    preview &&
    !unavailable &&
    ["draft", "published", "pending_review"].includes(record.status);
  return (
    <div className="space-y-2">
      <PromotionFields value={plan} onChange={setPlan} disabled={!editable} />
      <Card className="p-4">
        <p className="text-xs text-muted-foreground">
          {current === "standard"
            ? "Standard listing"
            : "Promotion selected — unpaid and inactive"}
        </p>
        <Button
          className="mt-3 w-full"
          variant="outline"
          disabled={!editable || plan === current}
          onClick={() => {
            if (!updatePromotionPlan(record.id, plan))
              setNotice("Promotion selection could not be updated.");
          }}
        >
          Save promotion selection
        </Button>
        {notice && (
          <p role="alert" className="mt-2 text-xs text-destructive">
            {notice}
          </p>
        )}
      </Card>
    </div>
  );
}
