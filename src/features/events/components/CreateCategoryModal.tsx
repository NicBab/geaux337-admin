"use client";
import { useEffect, useRef, useState } from "react";
import { useAuth } from "@clerk/nextjs";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Label } from "@/components/ui/Label";
import { createEventCategory } from "../api/events-catalog";
export function CreateCategoryModal({
  onClose,
  onCreated,
}: {
  onClose: () => void;
  onCreated: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const { getToken } = useAuth();
  const [label, setLabel] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  useEffect(() => {
    const element = dialog.current;
    if (element && !element.open) element.showModal();
    return () => {
      if (element?.open) element.close();
    };
  }, []);
  return (
    <dialog
      ref={dialog}
      aria-labelledby="category-title"
      onCancel={(e) => {
        e.preventDefault();
        if (!busy) onClose();
      }}
      className="fixed inset-0 m-auto w-[calc(100%-2rem)] max-w-md rounded-2xl border border-border bg-card p-6 text-foreground shadow-2xl backdrop:bg-black/55"
    >
      <form
        onSubmit={async (e) => {
          e.preventDefault();
          if (busy) return;
          setBusy(true);
          setError("");
          try {
            await createEventCategory(await getToken(), label.trim());
            onCreated();
          } catch (err) {
            setError(
              err instanceof Error ? err.message : "Unable to create category.",
            );
          } finally {
            setBusy(false);
          }
        }}
      >
        <h2 id="category-title" className="text-xl font-semibold">
          Create category
        </h2>
        <p className="mt-2 text-sm text-muted-foreground">
          This category will be available to all organizers and event discovery
          filters.
        </p>
        <div className="mt-5">
          <Label htmlFor="category-label">Category name</Label>
          <Input
            id="category-label"
            value={label}
            onChange={(e) => setLabel(e.target.value)}
            required
            minLength={2}
            maxLength={60}
            placeholder="e.g. Workshops"
            className="mt-2"
            disabled={busy}
          />
        </div>
        {error && (
          <p role="alert" className="mt-3 text-sm text-destructive">
            {error}
          </p>
        )}
        <div className="mt-6 flex justify-end gap-2">
          <Button
            type="button"
            variant="outline"
            disabled={busy}
            onClick={onClose}
          >
            Cancel
          </Button>
          <Button type="submit" disabled={busy || label.trim().length < 2}>
            {busy ? "Creating…" : "Create category"}
          </Button>
        </div>
      </form>
    </dialog>
  );
}
