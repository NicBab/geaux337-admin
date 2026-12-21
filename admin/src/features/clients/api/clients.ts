import { apiUrl } from "@/config/auth";
import type { ClientDirectoryPage, DirectoryClient } from "../clients.types";

async function request<T>(
  token: string | null,
  path: string,
  signal: AbortSignal,
): Promise<T> {
  if (!token) throw new Error("Sign in to continue.");
  const response = await fetch(apiUrl + "/api/v1/clients/admin" + path, {
    headers: { Authorization: "Bearer " + token },
    cache: "no-store",
    signal,
  });
  if (!response.ok) {
    const result: { error?: string } = await response.json().catch(() => ({}));
    throw new Error(result.error ?? "Unable to load client accounts.");
  }
  return response.json() as Promise<T>;
}

export function listClients(
  token: string | null,
  page: number,
  search: string,
  signal: AbortSignal,
) {
  return request<ClientDirectoryPage>(
    token,
    "?" + new URLSearchParams({ page: String(page), search }).toString(),
    signal,
  );
}

export function getClient(
  token: string | null,
  id: string,
  signal: AbortSignal,
) {
  return request<{ client: DirectoryClient }>(
    token,
    "/" + encodeURIComponent(id),
    signal,
  );
}
