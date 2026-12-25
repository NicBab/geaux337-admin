import { apiUrl } from "@/config/auth";
import type {
  AdminEvent,
  CategoryOption,
  EventImagePreview,
  LocationSuggestion,
  EventStatus,
  TicketMode,
  PromotionPlanId,
  ManagementEvent,
  ManagementEventPage,
  AdminEventWrite,
  ModerationAction,
  PromotionAction,
  PromotionSelection,
} from "../events.types";

async function request<T>(
  token: string | null,
  path: string,
  method = "GET",
  body?: object | File,
): Promise<T> {
  if (!token) throw new Error("Sign in to continue.");
  const binary = body instanceof Blob;
  const response = await fetch(apiUrl + "/api/v1/events/" + path, {
    method,
    headers: {
      Authorization: "Bearer " + token,
      ...(body
        ? {
            "Content-Type": binary
              ? "application/octet-stream"
              : "application/json",
          }
        : {}),
    },
    body: body ? (binary ? (body as File) : JSON.stringify(body)) : undefined,
    cache: "no-store",
    signal: AbortSignal.timeout(method === "GET" ? 20000 : 90000),
  });
  if (!response.ok) {
    const result: { error?: string } = await response.json().catch(() => ({}));
    throw new Error(
      result.error ?? "Event service is temporarily unavailable.",
    );
  }
  return response.json() as Promise<T>;
}
function fromRecord(row: ManagementEvent): AdminEvent {
  return {
    id: row.id,
    version: row.version,
    organizationId: row.organizationId,
    organizerId: row.organizerApplicationId,
    submitted: row.createdAt,
    organizerName: row.hostName,
    title: row.title,
    description: row.description,
    category: row.category.toLowerCase(),
    categoryLabel: row.categoryLabel,
    status: row.status.toLowerCase() as EventStatus,
    start_time: row.startsAt ?? "",
    end_time: row.endsAt ?? "",
    archiveAt: row.archiveAt,
    latitude: row.latitude,
    longitude: row.longitude,
    venue_name: row.venueName,
    address: row.address,
    city: row.city,
    age_info: row.ageInfo,
    image_url: row.imageUrl ?? undefined,
    imageId: row.imageId ?? null,
    website_url: row.websiteUrl ?? undefined,
    ticket_mode: row.ticketMode.toLowerCase() as TicketMode,
    promotion_plan: row.requestedPromotionPlan.toLowerCase() as PromotionPlanId,
    promotionGrant: row.promotionGrant ?? null,
    promotionEligible: row.promotionEligible === true,
    ticket_url: row.ticketUrl ?? undefined,
    price: row.priceCents / 100,
    capacity: row.capacity ?? undefined,
    max_per_order: row.maxPerOrder ?? undefined,
    lastReason: row.lastReason ?? undefined,
    views: row.metrics?.views ?? null,
    saves: row.metrics?.saves ?? null,
    ticket_clicks: row.metrics?.ticketClicks ?? null,
  };
}
async function listAll(token: string | null, path: string) {
  const rows = new Map<string, AdminEvent>();
  const pageSize = 100;
  for (let page = 1; ; page++) {
    const result = await request<ManagementEventPage>(
      token,
      path + "?page=" + page + "&pageSize=" + pageSize,
    );
    for (const item of result.events) rows.set(item.id, fromRecord(item));
    if (page * pageSize >= result.total || result.events.length < pageSize)
      return [...rows.values()];
  }
}

export const listEvents = (token: string | null) => listAll(token, "admin");
export async function saveEvent(
  token: string | null,
  input: AdminEventWrite,
  existing?: AdminEvent,
) {
  const result = await request<{ event: ManagementEvent }>(
    token,
    existing ? "admin/" + encodeURIComponent(existing.id) : "admin",
    existing ? "PATCH" : "POST",
    existing ? { ...input, version: existing.version } : input,
  );
  return fromRecord(result.event);
}
export async function moderateEvent(
  token: string | null,
  event: AdminEvent,
  action: ModerationAction,
  reason: string,
) {
  const result = await request<{ event: ManagementEvent }>(
    token,
    "admin/" + encodeURIComponent(event.id) + "/moderate",
    "POST",
    { action, reason, version: event.version },
  );
  return fromRecord(result.event);
}

export async function changeEventPromotion(
  token: string | null,
  event: AdminEvent,
  action: PromotionAction,
  reason: string,
  selection?: PromotionSelection,
) {
  const result = await request<{ event: ManagementEvent }>(
    token,
    "admin/" + encodeURIComponent(event.id) + "/promotion",
    "POST",
    { action, reason, version: event.version, ...selection },
  );
  return fromRecord(result.event);
}

export async function searchEventLocations(
  token: string | null,
  address: string,
  city: string,
) {
  return request<{ locations: LocationSuggestion[] }>(
    token,
    "admin/location-search",
    "POST",
    { address, city },
  );
}

export function uploadEventImage(token: string | null, file: File) {
  return request<EventImagePreview>(token, "admin/images", "POST", file);
}
export function getEventImage(token: string | null, imageId: string) {
  return request<EventImagePreview>(
    token,
    "admin/images" + "/" + encodeURIComponent(imageId),
  );
}

export async function listEventCategories(
  signal?: AbortSignal,
): Promise<CategoryOption[]> {
  const response = await fetch(apiUrl + "/api/v1/events/categories", {
    cache: "no-store",
    signal,
  });
  if (!response.ok) throw new Error("Unable to load event categories.");
  const { categories }: { categories: CategoryOption[] } =
    await response.json();
  if (
    !Array.isArray(categories) ||
    !categories.every(
      (c) =>
        typeof c.id === "string" &&
        /^[A-Z0-9]+(?:_[A-Z0-9]+)*$/.test(c.id) &&
        c.id !== "ALL" &&
        typeof c.label === "string",
    )
  )
    throw new Error("Invalid category response.");
  return categories.map((c) => ({ id: c.id.toLowerCase(), label: c.label }));
}

export async function createEventCategory(token: string | null, label: string) {
  const result = await request<{ category: CategoryOption }>(
    token,
    "admin/categories",
    "POST",
    { label },
  );
  return { id: result.category.id.toLowerCase(), label: result.category.label };
}
