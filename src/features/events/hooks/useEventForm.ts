"use client";
import { useState } from "react";
import { TZDate } from "@date-fns/tz";
import { format } from "date-fns";
import type {
  AdminEvent,
  AdminEventWrite,
  EventFormValues,
} from "../events.types";

const timeZone = "America/Chicago";
const initialValues: EventFormValues = {
  location: null,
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
  imageId: null,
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

function localDate(value: string) {
  return value
    ? format(
        new TZDate(new Date(value).getTime(), timeZone),
        "yyyy-MM-dd'T'HH:mm",
      )
    : "";
}
function initial(event?: AdminEvent): EventFormValues {
  if (!event) return initialValues;
  return {
    location:
      event.latitude !== null && event.longitude !== null
        ? { latitude: event.latitude, longitude: event.longitude }
        : null,
    title: event.title,
    organizerName: event.organizerName,
    description: event.description,
    category: event.category,
    startLocal: localDate(event.start_time),
    endLocal: localDate(event.end_time),
    venue_name: event.venue_name,
    address: event.address,
    city: event.city,
    age_info: event.age_info,
    image_url: event.imageId ? "" : (event.image_url ?? ""),
    imageId: event.imageId ?? null,
    ticket_mode: event.ticket_mode,
    promotion_plan: event.promotion_plan ?? "standard",
    website_url: event.website_url ?? "",
    ticket_url: event.ticket_url ?? "",
    price: String(event.price),
    max_per_order: String(event.max_per_order ?? 6),
    capacity: event.capacity === undefined ? "" : String(event.capacity),
  };
}
export function useEventForm(event?: AdminEvent) {
  const [values, setValues] = useState<EventFormValues>(() => initial(event));
  const [errors, setErrors] = useState<Errors>({});
  function set<K extends keyof EventFormValues>(
    key: K,
    value: EventFormValues[K],
  ) {
    setValues((previous) => ({
      ...previous,
      [key]: value,
      ...(key === "image_url" ? { imageId: null } : {}),
      ...((key === "address" || key === "city") && previous[key] !== value
        ? { location: null }
        : {}),
    }));
    setErrors((previous) => ({ ...previous, [key]: undefined }));
  }

  function selectImage(imageId: string | null) {
    setValues((previous) => ({ ...previous, imageId, image_url: "" }));
    setErrors((previous) => ({ ...previous, image_url: undefined }));
  }
  function selectLocation(
    suggestion: EventFormValues["location"] & { address: string; city: string },
  ) {
    setValues((previous) => ({
      ...previous,
      address: suggestion.address,
      city: suggestion.city,
      location: {
        latitude: suggestion.latitude,
        longitude: suggestion.longitude,
      },
    }));
    setErrors((previous) => ({ ...previous, address: undefined }));
  }
  function build(status: "draft" | "published"): AdminEventWrite | null {
    const mustComplete = status === "published";
    const next: Errors = {};
    const title = values.title.trim();
    const organizerName = values.organizerName.trim();
    if (!title) next.title = "Enter an event name.";
    if (!organizerName) next.organizerName = "Enter a host or organizer name.";
    if (mustComplete && !values.description.trim())
      next.description = "Describe your event.";
    if (mustComplete && !values.venue_name.trim())
      next.venue_name = "Enter a venue name.";
    if (mustComplete && !values.address.trim())
      next.address = "Enter the venue address.";
    const start = utcDate(values.startLocal);
    const end = utcDate(values.endLocal);
    if ((mustComplete || values.startLocal) && !start)
      next.startLocal = "Choose a valid Central start date and time.";
    if ((mustComplete || values.endLocal) && !end)
      next.endLocal = "Choose a valid Central end date and time.";
    if (start && end && end <= start)
      next.endLocal = "End time must be after the start time.";

    const external = values.ticket_mode === "external";
    const native = values.ticket_mode === "native";
    if (
      external &&
      (mustComplete || values.ticket_url.trim()) &&
      !secureUrl(values.ticket_url.trim())
    )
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
      values.capacity.trim() !== "" &&
      (!Number.isSafeInteger(capacity) || capacity < 1 || capacity > 100000)
    )
      next.capacity = "Enter a whole-number capacity from 1 to 100,000.";
    if (values.image_url.trim() && !secureUrl(values.image_url.trim()))
      next.image_url = "Use a valid HTTPS image URL.";
    if (native && values.capacity.trim() && maxPerOrder > capacity)
      next.max_per_order = "Maximum tickets per order cannot exceed capacity.";
    setErrors(next);
    if (Object.keys(next).length || (native && status === "published"))
      return null;

    return {
      title,
      hostName: organizerName,
      description: values.description.trim(),
      category: values.category.toUpperCase() as Uppercase<
        EventFormValues["category"]
      >,
      startsAt: start || null,
      endsAt: end || null,
      venueName: values.venue_name.trim(),
      address: values.address.trim(),
      city: values.city,
      ageInfo: values.age_info,
      imageId: values.imageId,
      imageUrl: values.imageId ? null : values.image_url.trim() || null,
      websiteUrl: values.website_url.trim() || null,
      latitude: values.location?.latitude ?? null,
      longitude: values.location?.longitude ?? null,
      ticketMode: values.ticket_mode.toUpperCase() as Uppercase<
        EventFormValues["ticket_mode"]
      >,
      ticketUrl: external ? values.ticket_url.trim() || null : null,
      priceCents: external || native ? Math.round(price * 100) : 0,
      maxPerOrder: native ? maxPerOrder : null,
      capacity: native && values.capacity.trim() ? capacity : null,
      requestedPromotionPlan: values.promotion_plan.toUpperCase() as Uppercase<
        EventFormValues["promotion_plan"]
      >,
      intent: status === "published" ? "PUBLISH" : "DRAFT",
    };
  }
  return { values, errors, set, build, selectLocation, selectImage };
}
