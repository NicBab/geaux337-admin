"use client";
import { useState } from "react";
import { TZDate } from "@date-fns/tz";
import { format } from "date-fns";
import type { AdminEvent, EventFormValues } from "../events.types";

const timeZone = "America/Chicago";
const initialValues: EventFormValues = {
  title: "",
  organizerName: "Geaux337",
  description: "",
  category: "music",
  startLocal: "",
  endLocal: "",
  venue_name: "",
  address: "",
  city: "Lafayette",
  age_info: "All ages",
  image_url: "",
  ticket_mode: "none",
  promotion_plan: "standard",
  website_url: "",
  ticket_url: "",
  price: "",
  max_per_order: "6",
  capacity: "",
};
type Errors = Partial<Record<keyof EventFormValues, string>>;

function utcDate(value: string) {
  const match = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})$/.exec(value);
  if (!match) return "";
  const [, year, month, day, hour, minute] = match;
  const date = new TZDate(
    Number(year),
    Number(month) - 1,
    Number(day),
    Number(hour),
    Number(minute),
    0,
    0,
    timeZone,
  );
  return Number.isFinite(date.getTime()) &&
    format(date, "yyyy-MM-dd'T'HH:mm") === value
    ? date.toISOString()
    : "";
}

function secureUrl(value: string) {
  try {
    const url = new URL(value);
    return (
      url.protocol === "https:" &&
      !url.username &&
      !url.password &&
      !!url.hostname
    );
  } catch {
    return false;
  }
}

export function useEventForm() {
  const [values, setValues] = useState<EventFormValues>(initialValues);
  const [errors, setErrors] = useState<Errors>({});
  function set<K extends keyof EventFormValues>(
    key: K,
    value: EventFormValues[K],
  ) {
    setValues((previous) => ({ ...previous, [key]: value }));
    setErrors((previous) => ({ ...previous, [key]: undefined }));
  }

  function build(status: "draft" | "published"): AdminEvent | null {
    const next: Errors = {};
    const title = values.title.trim();
    const organizerName = values.organizerName.trim();
    if (!title) next.title = "Enter an event name.";
    if (!organizerName) next.organizerName = "Enter a host or organizer name.";
    if (!values.description.trim()) next.description = "Describe your event.";
    if (!values.venue_name.trim()) next.venue_name = "Enter a venue name.";
    if (!values.address.trim()) next.address = "Enter the venue address.";
    const start = utcDate(values.startLocal);
    const end = utcDate(values.endLocal);
    if (!start) next.startLocal = "Choose a valid Central start date and time.";
    if (!end) next.endLocal = "Choose a valid Central end date and time.";
    if (start && end && end <= start)
      next.endLocal = "End time must be after the start time.";

    const external = values.ticket_mode === "external";
    const native = values.ticket_mode === "native";
    if (external && !secureUrl(values.ticket_url.trim()))
      next.ticket_url = "Enter a full HTTPS ticket URL.";
    if (values.website_url.trim() && !secureUrl(values.website_url.trim()))
      next.website_url = "Enter a full HTTPS business website URL.";
    const price = values.price.trim() === "" ? 0 : Number(values.price);
    if (
      (external || native) &&
      (!Number.isFinite(price) ||
        price < 0 ||
        price > 100000 ||
        !/^\d+(\.\d{1,2})?$/.test(values.price.trim() || "0"))
    )
      next.price = "Enter a valid price with up to 2 decimal places.";
    const maxPerOrder = Number(values.max_per_order);
    if (
      native &&
      (!Number.isSafeInteger(maxPerOrder) ||
        maxPerOrder < 1 ||
        maxPerOrder > 100)
    )
      next.max_per_order = "Enter a whole-number limit from 1 to 100.";
    const capacity = Number(values.capacity);
    if (
      native &&
      (!Number.isSafeInteger(capacity) || capacity < 1 || capacity > 100000)
    )
      next.capacity = "Enter a whole-number capacity from 1 to 100,000.";
    if (
      values.image_url &&
      !/^data:image\/(jpeg|png|webp);base64,/.test(values.image_url) &&
      !secureUrl(values.image_url)
    )
      next.image_url = "Use a valid HTTPS image URL or local image.";
    setErrors(next);
    if (Object.keys(next).length || (native && status === "published"))
      return null;

    return {
      id: `preview-${crypto.randomUUID()}`,
      title,
      organizerId: null,
      organizerName,
      description: values.description.trim(),
      category: values.category,
      status,
      start_time: start,
      end_time: end,
      venue_name: values.venue_name.trim(),
      address: values.address.trim(),
      city: values.city,
      age_info: values.age_info,
      image_url: values.image_url || undefined,
      ticket_mode: values.ticket_mode,
      promotion_plan:
        values.promotion_plan === "standard"
          ? undefined
          : values.promotion_plan,
      website_url: values.website_url.trim() || undefined,
      ticket_url: external ? values.ticket_url.trim() : undefined,
      price: external || native ? price : 0,
      max_per_order: native ? maxPerOrder : undefined,
      capacity: native ? capacity : undefined,
      remaining: native ? capacity : undefined,
      views: 0,
      saves: 0,
      ticket_clicks: 0,
      submitted: new Date().toISOString(),
    };
  }
  return { values, errors, set, build };
}
