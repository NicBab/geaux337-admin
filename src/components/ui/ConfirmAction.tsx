"use client";
import { useEffect, useRef, useState } from "react";
import { Button } from "./Button";
import { Textarea } from "./Textarea";
import { Label } from "./Label";
export function ConfirmAction({
  title,
  description,
  confirmLabel,
  danger = false,
  onClose,
  onConfirm,
}: {
  title: string;
  description: string;
  confirmLabel: string;
  danger?: boolean;
  onClose: () => void;
  onConfirm: (reason: string) => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [reason, setReason] = useState("");
  useEffect(() => {
    dialog.current?.showModal();
  }, []);
  return (
    <dialog
      ref={dialog}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      aria-labelledby="confirm-title"
      className="fixed inset-0 m-auto w-[calc(100%-32px)] max-w-md rounded-2xl border border-border bg-card p-0 text-foreground shadow-2xl backdrop:bg-black/50"
    >
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (reason.trim()) {
            onConfirm(reason.trim());
            onClose();
          }
        }}
        className="p-6"
      >
        <h2 id="confirm-title" className="text-lg font-semibold">
          {title}
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          {description}
        </p>
        <p className="mt-3 rounded-lg bg-brand-soft p-3 text-xs text-brand">
          Development preview only. No live account or listing will change.
        </p>
        <div className="mt-4 space-y-2">
          <Label htmlFor="action-reason">Reason (required)</Label>
          <Textarea
            id="action-reason"
            required
            maxLength={500}
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            placeholder="Explain the reason for this action…"
            rows={3}
          />
        </div>
        <div className="mt-5 flex flex-wrap justify-end gap-2">
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button
            type="submit"
            variant={danger ? "danger" : "primary"}
            disabled={!reason.trim()}
          >
            {confirmLabel}
          </Button>
        </div>
      </form>
    </dialog>
  );
}
