"use client";

import { useEffect, useRef, useState } from "react";
import { CalendarPlus, Save, X } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { useEventCatalog } from "../hooks/useEventCatalog";
import { useEventForm } from "../hooks/useEventForm";
import { EventDetailsFields } from "./EventDetailsFields";
import { EventScheduleFields } from "./EventScheduleFields";
import { TicketModeFields } from "./TicketModeFields";
import { PromotionFields } from "./PromotionFields";
import { EventImageField } from "./EventImageField";

export function CreateEventModal({
  onClose,
  onCreated,
}: {
  onClose: () => void;
  onCreated: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const { preview, unavailable, addPreviewEvent } = useEventCatalog();
  const { values, errors, set, build } = useEventForm();
  const [notice, setNotice] = useState("");
  const canPreview = preview && !unavailable;
  const native = values.ticket_mode === "native";

  useEffect(() => {
    const element = dialog.current;
    if (element && !element.open) element.showModal();
    return () => {
      if (element?.open) element.close();
    };
  }, []);

  function close() {
    dialog.current?.close();
    onClose();
  }

  function create(status: "draft" | "published") {
    if (!canPreview || (native && status === "published")) return;
    const event = build(status);
    if (!event) {
      setNotice("Please review the marked fields before continuing.");
      return;
    }
    if (addPreviewEvent(event)) {
      dialog.current?.close();
      onCreated();
    } else setNotice("The local event preview is unavailable.");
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
          create("published");
        }}
        className="block"
      >
        <header className="flex shrink-0 items-start justify-between gap-4 border-b border-border px-5 py-4 sm:px-6">
          <div>
            <h2
              id="create-event-title"
              className="text-xl font-semibold tracking-tight"
            >
              Create new event
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Create an event directly as a platform administrator.
            </p>
          </div>
          <button
            type="button"
            aria-label="Close create event"
            onClick={close}
            className="grid size-9 shrink-0 place-items-center rounded-lg text-muted-foreground hover:bg-muted hover:text-foreground"
          >
            <X className="size-5" />
          </button>
        </header>
        <div className="bg-background/60 p-4 sm:p-6">
          <p
            className="mb-4 rounded-xl border border-brand/25 bg-brand-soft px-4 py-3 text-xs text-brand"
            role="status"
          >
            {canPreview
              ? "Development preview only. Events stay in this browser session and are not published to Geaux337."
              : "Event saving will be available when the backend is connected."}
          </p>
          <div className="grid items-start gap-4 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
            <div className="min-w-0 space-y-4">
              <EventDetailsFields
                values={values}
                errors={errors}
                onChange={set}
              />
              <EventScheduleFields
                values={values}
                errors={errors}
                onChange={set}
              />
            </div>
            <div className="min-w-0 space-y-4">
              <EventImageField
                value={values.image_url}
                error={errors.image_url}
                onChange={(value) => set("image_url", value)}
                preview={canPreview}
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
        </div>
        <footer className="border-t border-border bg-card px-5 py-4 sm:px-6">
          {notice && (
            <p role="alert" className="mb-3 text-sm text-destructive">
              {notice}
            </p>
          )}
          <div className="flex flex-wrap justify-end gap-2">
            <Button variant="ghost" onClick={close}>
              Cancel
            </Button>
            <Button
              variant="outline"
              disabled={!canPreview}
              onClick={() => create("draft")}
            >
              <Save className="size-4" />
              Save draft
            </Button>
            <Button type="submit" disabled={!canPreview || native}>
              <CalendarPlus className="size-4" />
              Publish preview
            </Button>
          </div>
        </footer>
      </form>
    </dialog>
  );
}
