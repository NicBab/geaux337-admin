import { apiUrl } from "@/config/auth";
export type Application = {
  id: string;
  organization: string;
  contactEmail: string;
  eventFocus: string;
  message: string;
  status: "PENDING" | "APPROVED" | "ACTIVE" | "REJECTED";
  createdAt: string;
  reviewedAt: string | null;
  activatedAt: string | null;
};
export async function applicationRequest<T>(
  token: string | null,
  path = "",
  method = "GET",
): Promise<T> {
  if (!token) throw new Error("Sign in to continue.");
  const response = await fetch(apiUrl + "/api/v1/organizers/admin" + path, {
    method,
    headers: { Authorization: "Bearer " + token },
    cache: "no-store",
  });
  if (!response.ok) {
    const result: { error?: string } = await response.json().catch(() => ({}));
    throw new Error(result.error ?? "Unable to load organizer applications.");
  }
  return response.json() as Promise<T>;
}
