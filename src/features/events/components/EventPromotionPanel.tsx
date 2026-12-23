"use client";
import { useState } from "react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { ConfirmAction } from "@/components/ui/ConfirmAction";
import { formatDate, formatTime } from "@/lib/dates";
import type { AdminEvent, PromotionAction } from "../events.types";
import { promotionStatusLabel } from "../event-promotions";
import { useEventCatalog } from "../hooks/useEventCatalog";
import { PromotionFields } from "./PromotionFields";

export function EventPromotionPanel({ record }: { record: AdminEvent }) {
  const { busy, unavailable, changePromotion } = useEventCatalog();
  const [decision, setDecision] = useState<{
    action: PromotionAction;
    record: AdminEvent;
  } | null>(null);
  const requested = record.promotion_plan ?? "standard";
  const grant = record.promotionGrant;
  const open = grant?.status === "ACTIVE" || grant?.status === "INACTIVE";
  const canGrant =
    !open &&
    record.promotionEligible &&
    record.status === "published" &&
    requested !== "standard";
  return (
    <div className="space-y-2">
      <PromotionFields value={requested} onChange={() => {}} disabled />
      <Card className="p-4">
        <h3 className="text-sm font-semibold">Promotion status</h3>
        <p className="mt-2 text-xs text-muted-foreground">
          {promotionStatusLabel(requested, grant)}
        </p>
        {grant && (
          <p className="mt-2 text-xs text-muted-foreground">
            {formatDate(grant.startsAt)} · {formatTime(grant.startsAt)} to{" "}
            {formatDate(grant.endsAt)} · {formatTime(grant.endsAt)} Central
          </p>
        )}
        <p className="mt-2 text-xs text-muted-foreground">
          Complimentary placement creates no charge. Organizer-paid checkout is
          not connected.
        </p>
        {record.organizationId === null &&
          ["draft", "published"].includes(record.status) && (
            <p className="mt-2 text-xs text-muted-foreground">
              Change the requested plan in Edit event.
            </p>
          )}
        {canGrant && (
          <Button
            className="mt-4 w-full"
            disabled={busy || unavailable}
            onClick={() => setDecision({ action: "GRANT", record })}
          >
            Grant complimentary promotion
          </Button>
        )}
        {open && (
          <Button
            className="mt-4 w-full"
            variant="danger"
            disabled={busy || unavailable}
            onClick={() => setDecision({ action: "REVOKE", record })}
          >
            Revoke promotion
          </Button>
        )}
        {!open && !canGrant && (
          <p className="mt-3 text-xs text-muted-foreground">
            A published, eligible event with a non-standard request can be
            granted priority.
          </p>
        )}
      </Card>
      {decision && (
        <ConfirmAction
          title={
            decision.action === "GRANT"
              ? "Grant complimentary promotion"
              : "Revoke promotion"
          }
          description={
            decision.action === "GRANT"
              ? "Activate the requested priority plan now, at no charge. Placement expires at the plan deadline or event end, whichever comes first."
              : "End priority placement immediately. The standard listing and history remain."
          }
          confirmLabel={
            decision.action === "GRANT" ? "Grant promotion" : "Revoke promotion"
          }
          danger={decision.action === "REVOKE"}
          live
          onClose={() => setDecision(null)}
          onConfirm={async (reason) => {
            await changePromotion(decision.record, decision.action, reason);
          }}
        />
      )}
    </div>
  );
}
