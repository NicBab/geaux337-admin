"use client";
import { useAuth } from "@clerk/nextjs";
import { useEffect, useState } from "react";
import { applicationRequest, type Application } from "../api/applications";

type ApplicationPage = {
  applications: Application[];
  total: number;
  pending: number;
  active: number;
  page: number;
  pageSize: number;
};
export function useApplications({
  page = 1,
  search = "",
  status = "all",
  id,
}: { page?: number; search?: string; status?: string; id?: string } = {}) {
  const { getToken, userId } = useAuth();
  const [version, setVersion] = useState(0);
  const path = id
    ? "/" + encodeURIComponent(id)
    : "?" +
      new URLSearchParams({ page: String(page), search, status }).toString();
  const [result, setResult] = useState<{
    userId: string;
    version: number;
    path: string;
    data?: ApplicationPage;
    error?: string;
  } | null>(null);
  useEffect(() => {
    if (!userId) return;
    let cancelled = false;
    void getToken()
      .then(async (token) => {
        if (id) {
          const data = await applicationRequest<{ application: Application }>(
            token,
            path,
          );
          return {
            applications: [data.application],
            total: 1,
            pending: 0,
            active: 0,
            page: 1,
            pageSize: 1,
          };
        }
        return applicationRequest<ApplicationPage>(token, path);
      })
      .then((data) => {
        if (!cancelled) setResult({ userId, version, path, data });
      })
      .catch((e) => {
        if (!cancelled)
          setResult({
            userId,
            version,
            path,
            error:
              e instanceof Error ? e.message : "Unable to load applications.",
          });
      });
    return () => {
      cancelled = true;
    };
  }, [getToken, userId, version, path, id]);
  const current =
    result &&
    result.userId === userId &&
    result.version === version &&
    result.path === path
      ? result
      : null;
  return {
    records: current?.data?.applications,
    total: current?.data?.total,
    pending: current?.data?.pending,
    active: current?.data?.active,
    pageSize: current?.data?.pageSize,
    error: current?.error,
    refresh: () => setVersion((n) => n + 1),
    getToken,
  };
}
