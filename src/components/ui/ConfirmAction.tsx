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
  live = false,
  onClose,
  onConfirm,
}: {
  title: string;
  description: string;
  confirmLabel: string;
  danger?: boolean;
  live?: boolean;
  onClose: () => void;
  onConfirm: (reason: string) => void | Promise<void>;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [reason, setReason] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  useEffect(() => {
    dialog.current?.showModal();
  }, []);
  return (
    <dialog
      ref={dialog}
      onCancel={(e) => {
        e.preventDefault();
        if (!busy) onClose();
      }}
      aria-labelledby="confirm-title"
      className="fixed inset-0 m-auto w-[calc(100%-32px)] max-w-md rounded-2xl border border-border bg-card p-0 text-foreground shadow-2xl backdrop:bg-black/50"
    >
      <form
        onSubmit={async (e) => {
          e.preventDefault();
          if (!reason.trim() || busy) return;
          setBusy(true);
          setError("");
          try {
            await onConfirm(reason.trim());
            onClose();
          } catch (error) {
            setError(
              error instanceof Error
                ? error.message
                : "Unable to complete this action.",
            );
          } finally {
            setBusy(false);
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
          {live
            ? "This decision updates the live listing and retains its history."
            : "Development preview only. No live account or listing will change."}
        </p>
        <div className="mt-4 space-y-2">
          <Label htmlFor="action-reason">Reason (required)</Label>
          <Textarea
            id="action-reason"
            required
            disabled={busy}
            maxLength={500}
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            placeholder="Explain the reason for this action…"
            rows={3}
          />
        </div>
        {error && (
          <p role="alert" className="mt-3 text-sm text-destructive">
            {error}
          </p>
        )}
        <div className="mt-5 flex flex-wrap justify-end gap-2">
          <Button variant="outline" disabled={busy} onClick={onClose}>
            Cancel
          </Button>
          <Button
            type="submit"
            variant={danger ? "danger" : "primary"}
            disabled={!reason.trim() || busy}
          >
            {busy ? "Saving…" : confirmLabel}
          </Button>
        </div>
      </form>
    </dialog>
  );
}
