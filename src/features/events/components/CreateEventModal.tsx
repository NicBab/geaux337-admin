"use client";

import { useEffect, useRef, useState } from "react";
import { CalendarPlus, Save, X } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { useEventCatalog } from "../hooks/useEventCatalog";
import { useEventImage } from "../hooks/useEventImage";
import { useEventForm } from "../hooks/useEventForm";
import { EventDetailsFields } from "./EventDetailsFields";
import { EventScheduleFields } from "./EventScheduleFields";
import { TicketModeFields } from "./TicketModeFields";
import { PromotionFields } from "./PromotionFields";
import type { AdminEvent } from "../events.types";
import { EventImageField } from "./EventImageField";

export function CreateEventModal({
  event,
  onClose,
  onCreated,
}: {
  event?: AdminEvent;
  onClose: () => void;
  onCreated: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const { unavailable, busy, save } = useEventCatalog();
  const [original] = useState(event);
  const { values, errors, set, build, selectLocation, selectImage } =
    useEventForm(original);
  const image = useEventImage(values.imageId);
  const [notice, setNotice] = useState("");
  const editable = !unavailable && !busy && !image.uploading;
  const native = values.ticket_mode === "native";

  useEffect(() => {
    const element = dialog.current;
    if (element && !element.open) element.showModal();
    return () => {
      if (element?.open) element.close();
    };
  }, []);

  function close() {
    if (busy || image.uploading) return;
    dialog.current?.close();
    onClose();
  }

  async function create(status: "draft" | "published") {
    if (
      !editable ||
      (native && status === "published") ||
      (original?.status === "published" && status === "draft")
    )
      return;
    const input = build(status);
    if (!input) {
      setNotice("Please review the marked fields before continuing.");
      return;
    }
    setNotice("");
    try {
      await save(input, original);
      dialog.current?.close();
      onCreated();
    } catch (error) {
      setNotice(
        error instanceof Error ? error.message : "Unable to save event.",
      );
    }
  }

  return (
    <dialog
      ref={dialog}
      style={{ maxHeight: "calc(100dvh - 2rem)", touchAction: "pan-y" }}
      aria-labelledby="create-event-title"
      onCancel={(event) => {
        event.preventDefault();
        close();
      }}
      className="fixed inset-0 m-auto w-[calc(100%-2rem)] max-w-5xl overflow-y-auto overscroll-contain rounded-2xl border border-border bg-card p-0 text-foreground shadow-2xl backdrop:bg-black/55"
    >
      <form
        noValidate
        onSubmit={(event) => {
          event.preventDefault();
          void create("published");
        }}
        className="block"
      >
        <header className="flex shrink-0 items-start justify-between gap-4 border-b border-border px-5 py-4 sm:px-6">
          <div>
            <h2
              id="create-event-title"
              className="text-xl font-semibold tracking-tight"
            >
              {original ? "Edit event" : "Create new event"}
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              {original
                ? "Update this platform event."
                : "Create an event directly as a platform administrator."}
            </p>
          </div>
          <button
            type="button"
            aria-label="Close create event"
            onClick={close}
            disabled={busy || image.uploading}
            className="grid size-9 shrink-0 place-items-center rounded-lg text-muted-foreground hover:bg-muted hover:text-foreground"
          >
            <X className="size-5" />
          </button>
        </header>
        <fieldset
          disabled={busy || unavailable || image.uploading}
          className="bg-background/60 p-4 sm:p-6"
        >
          {unavailable && (
            <p role="alert" className="mb-4 text-sm text-destructive">
              Event service unavailable. Close this form and refresh the
              listing.
            </p>
          )}
          <div className="grid items-start gap-4 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
            <div className="min-w-0 space-y-4">
              <EventDetailsFields
                values={values}
                errors={errors}
                onChange={set}
              />
              <EventScheduleFields
                editable={editable}
                onSelectLocation={selectLocation}
                values={values}
                errors={errors}
                onChange={set}
              />
            </div>
            <div className="min-w-0 space-y-4">
              <EventImageField
                value={values.image_url}
                imageId={values.imageId}
                image={image}
                onSelect={selectImage}
                error={errors.image_url}
                onChange={(value) => set("image_url", value)}
                disabled={!editable}
              />
              <TicketModeFields
                values={values}
                errors={errors}
                onChange={set}
              />
              <PromotionFields
                value={values.promotion_plan}
                onChange={(plan) => set("promotion_plan", plan)}
              />
            </div>
          </div>
        </fieldset>
        <footer className="border-t border-border bg-card px-5 py-4 sm:px-6">
          {notice && (
            <p role="alert" className="mb-3 text-sm text-destructive">
              {notice}
            </p>
          )}
          <div className="flex flex-wrap justify-end gap-2">
            <Button
              variant="ghost"
              disabled={busy || image.uploading}
              onClick={close}
            >
              Cancel
            </Button>
            <Button
              variant="outline"
              disabled={!editable || original?.status === "published"}
              onClick={() => void create("draft")}
            >
              <Save className="size-4" />
              Save draft
            </Button>
            <Button type="submit" disabled={!editable || native}>
              <CalendarPlus className="size-4" />
              {busy
                ? "Saving…"
                : original?.status === "published"
                  ? "Save changes"
                  : "Publish event"}
            </Button>
          </div>
        </footer>
      </form>
    </dialog>
  );
}
