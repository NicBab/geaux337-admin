"use client";
import { useAuth } from "@clerk/nextjs";
import { useEffect, useState } from "react";
import { getClient, listClients } from "../api/clients";
import type { ClientDirectoryPage } from "../clients.types";

export function useClients({
  page = 1,
  search = "",
  id,
}: { page?: number; search?: string; id?: string } = {}) {
  const { getToken, userId, sessionId } = useAuth();
  const [version, setVersion] = useState(0);
  const key = JSON.stringify([userId, sessionId, page, search, id, version]);
  const [result, setResult] = useState<{
    key: string;
    data?: ClientDirectoryPage;
    error?: string;
  } | null>(null);
  useEffect(() => {
    if (!userId || !sessionId) return;
    const controller = new AbortController();
    const timeout = setTimeout(
      () => {
        void getToken()
          .then(async (token) => {
            if (id) {
              const { client } = await getClient(token, id, controller.signal);
              return { clients: [client], total: 1, page: 1, pageSize: 1 };
            }
            return listClients(token, page, search, controller.signal);
          })
          .then((data) => {
            if (!controller.signal.aborted) setResult({ key, data });
          })
          .catch((error: unknown) => {
            if (!controller.signal.aborted)
              setResult({
                key,
                error:
                  error instanceof Error
                    ? error.message
                    : "Unable to load client accounts.",
              });
          });
      },
      search ? 350 : 0,
    );
    return () => {
      clearTimeout(timeout);
      controller.abort();
    };
  }, [getToken, userId, sessionId, key, id, page, search]);
  const current = result?.key === key ? result : null;
  return {
    records: current?.data?.clients,
    total: current?.data?.total,
    pageSize: current?.data?.pageSize,
    error: current?.error,
    refresh: () => setVersion((n) => n + 1),
  };
}
