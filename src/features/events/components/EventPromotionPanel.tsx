"use client";
import { useState } from "react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { ConfirmAction } from "@/components/ui/ConfirmAction";
import { Select } from "@/components/ui/Select";
import { Label } from "@/components/ui/Label";
import { Input } from "@/components/ui/Input";
import { formatDate, formatTime } from "@/lib/dates";
import type {
  AdminEvent,
  PromotionAction,
  PromotionSelection,
} from "../events.types";
import { getPromotionPlan, promotionStatusLabel } from "../event-promotions";
import { useEventCatalog } from "../hooks/useEventCatalog";

type Plan = PromotionSelection["plan"];
const plans: { value: Plan; label: string }[] = [
  { value: "CATEGORY_1D", label: "Category priority · 24 hours" },
  { value: "CATEGORY_3D", label: "Category priority · 3 days" },
  { value: "CATEGORY_7D", label: "Category priority · 7 days" },
  { value: "HOMEPAGE_1D", label: "Homepage featured · 24 hours" },
];

export function EventPromotionPanel({ record }: { record: AdminEvent }) {
  // Reset only when the server commits a new event version.
  return (
    <PromotionControls key={`${record.id}:${record.version}`} record={record} />
  );
}
function PromotionControls({ record }: { record: AdminEvent }) {
  const { busy, unavailable, changePromotion } = useEventCatalog();
  const requested = record.promotion_plan ?? "standard";
  const grant = record.promotionGrant;
  const open = grant?.status === "ACTIVE" || grant?.status === "INACTIVE";
  const eligible = record.promotionEligible && record.status === "published";
  const [plan, setPlan] = useState<Plan>(() => {
    const preferred = open ? grant?.plan : requested.toUpperCase();
    return (
      plans.find((item) => item.value === preferred)?.value ?? "CATEGORY_1D"
    );
  });
  const [duration, setDuration] = useState("");
  const [decision, setDecision] = useState<{
    action: PromotionAction;
    selection?: PromotionSelection;
  } | null>(null);
  const hours = duration.trim() ? Number(duration) : undefined;
  const validDuration =
    hours === undefined ||
    (Number.isInteger(hours) && hours >= 1 && hours <= 168);
  const disabled = busy || unavailable;
  const action = open ? "MODIFY" : "GRANT";
  return (
    <Card className="space-y-3 p-4">
      <h3 className="text-sm font-semibold">Promotion placement</h3>
      <p className="text-xs text-muted-foreground">
        Requested: {getPromotionPlan(requested).name}
      </p>
      <p className="text-xs text-muted-foreground">
        {promotionStatusLabel(requested, grant)}
      </p>
      {grant && (
        <p className="text-xs text-muted-foreground">
          {formatDate(grant.startsAt)} · {formatTime(grant.startsAt)} to{" "}
          {formatDate(grant.endsAt)} · {formatTime(grant.endsAt)} Central
        </p>
      )}
      <p className="text-xs text-muted-foreground">
        Complimentary placement creates no charge. Choose any placement
        regardless of the organizer request.
      </p>
      {eligible && (
        <>
          <div>
            <Label htmlFor="admin-promotion-plan">
              Placement and default duration
            </Label>
            <Select
              id="admin-promotion-plan"
              value={plan}
              disabled={disabled}
              onChange={(e) => {
                const selected = plans.find(
                  (item) => item.value === e.target.value,
                );
                if (selected) setPlan(selected.value);
              }}
            >
              {plans.map((item) => (
                <option key={item.value} value={item.value}>
                  {item.label}
                </option>
              ))}
            </Select>
          </div>
          <div>
            <Label htmlFor="admin-promotion-duration">
              Custom duration (hours, optional)
            </Label>
            <Input
              id="admin-promotion-duration"
              type="number"
              min={1}
              max={168}
              step={1}
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
              placeholder="Use selected plan duration"
              disabled={disabled}
              aria-invalid={!validDuration}
            />
            <p className="mt-1 text-xs text-muted-foreground">
              1–168 hours from confirmation, capped at event end.
            </p>
          </div>
          <Button
            className="w-full"
            disabled={disabled || !validDuration}
            onClick={() =>
              setDecision({ action, selection: { plan, durationHours: hours } })
            }
          >
            {open ? "Modify promotion" : "Grant complimentary promotion"}
          </Button>
        </>
      )}
      {open && (
        <Button
          className="w-full"
          variant="danger"
          disabled={disabled}
          onClick={() => setDecision({ action: "REVOKE" })}
        >
          Revoke promotion
        </Button>
      )}
      {!eligible && !open && (
        <p className="text-xs text-muted-foreground">
          Only active published events can receive priority.
        </p>
      )}
      {decision && (
        <ConfirmAction
          title={
            decision.action === "GRANT"
              ? "Grant complimentary promotion"
              : decision.action === "MODIFY"
                ? "Modify promotion"
                : "Revoke promotion"
          }
          description={
            decision.action === "REVOKE"
              ? "End priority immediately. The standard listing and history remain."
              : "Activate the selected placement at no charge. The duration starts now and ends no later than the event end. Previous placement history is retained."
          }
          confirmLabel={
            decision.action === "REVOKE"
              ? "Revoke promotion"
              : decision.action === "MODIFY"
                ? "Modify promotion"
                : "Grant promotion"
          }
          danger={decision.action === "REVOKE"}
          live
          onClose={() => setDecision(null)}
          onConfirm={async (reason) => {
            await changePromotion(
              record,
              decision.action,
              reason,
              decision.selection,
            );
          }}
        />
      )}
    </Card>
  );
}
