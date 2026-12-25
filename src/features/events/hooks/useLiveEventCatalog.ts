"use client";
import { useEffect, useRef, useState } from "react";
import {
  listEvents,
  saveEvent,
  moderateEvent,
  changeEventPromotion,
} from "../api/events-catalog";
import type {
  AdminEvent,
  AdminEventWrite,
  ModerationAction,
  PromotionAction,
  PromotionSelection,
} from "../events.types";

type Snapshot = { revision: number; records: AdminEvent[]; error?: string };
export function useLiveEventCatalog(getToken: () => Promise<string | null>) {
  const [revision, setRevision] = useState(0);
  const [snapshot, setSnapshot] = useState<Snapshot | null>(null);
  const [busy, setBusy] = useState(false);
  const writing = useRef(false);
  useEffect(() => {
    let active = true;
    void (async () => {
      try {
        const result = await listEvents(await getToken());
        if (active) setSnapshot({ revision, records: result });
      } catch (error) {
        if (active)
          setSnapshot({
            revision,
            records: [],
            error:
              error instanceof Error ? error.message : "Unable to load events.",
          });
      }
    })();
    return () => {
      active = false;
    };
  }, [getToken, revision]);
  const current = snapshot?.revision === revision ? snapshot : null;
  const unavailable = !current || !!current.error;
  async function mutate(work: (token: string | null) => Promise<AdminEvent>) {
    if (unavailable || writing.current)
      throw new Error(
        "Event service is busy or unavailable. Refresh and try again.",
      );
    writing.current = true;
    setBusy(true);
    try {
      const event = await work(await getToken());
      setSnapshot((previous) =>
        previous?.revision === revision
          ? {
              ...previous,
              records: previous.records.some((row) => row.id === event.id)
                ? previous.records.map((row) =>
                    row.id === event.id ? event : row,
                  )
                : [event, ...previous.records],
            }
          : previous,
      );
      return event;
    } finally {
      writing.current = false;
      setBusy(false);
    }
  }
  return {
    records: current?.records ?? [],

    loading: !current,
    unavailable,
    error: current?.error,
    busy,
    refresh: () => {
      if (!writing.current) setRevision((value) => value + 1);
    },

    save: (input: AdminEventWrite, existing?: AdminEvent) =>
      mutate((token) => saveEvent(token, input, existing)),
    changePromotion: (
      event: AdminEvent,
      action: PromotionAction,
      reason: string,
      selection?: PromotionSelection,
    ) =>
      mutate((token) =>
        changeEventPromotion(token, event, action, reason, selection),
      ),
    changeStatus: (
      event: AdminEvent,
      action: ModerationAction,
      reason: string,
    ) => mutate((token) => moderateEvent(token, event, action, reason)),
  };
}
