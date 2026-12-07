"use client";

import { useCallback, useEffect, useState } from "react";

import { getErrorMessage } from "@/lib/api";

interface AsyncSnapshot<T> {
  key: string;
  data: T | null;
  error: string | null;
}

export interface UseAsyncDataResult<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
  reload: () => void;
}

/** Minimal keyed async resource hook for one-off GET requests. */
export function useAsyncData<T>(
  load: () => Promise<T>,
  queryKey: string,
  enabled = true,
): UseAsyncDataResult<T> {
  const [reloadKey, setReloadKey] = useState(0);
  const [snapshot, setSnapshot] = useState<AsyncSnapshot<T> | null>(null);

  const requestKey = `${queryKey}:${reloadKey}`;

  useEffect(() => {
    if (!enabled) return;

    let cancelled = false;

    load()
      .then((data) => {
        if (cancelled) return;
        setSnapshot({ key: requestKey, data, error: null });
      })
      .catch((error) => {
        if (cancelled) return;
        setSnapshot((current) => ({
          key: requestKey,
          data: current?.data ?? null,
          error: getErrorMessage(error),
        }));
      });

    return () => {
      cancelled = true;
    };
  }, [enabled, load, requestKey]);

  const reload = useCallback(() => {
    setReloadKey((current) => current + 1);
  }, []);

  const current = snapshot?.key === requestKey ? snapshot : null;

  return {
    data: current?.data ?? snapshot?.data ?? null,
    loading: enabled && !current,
    error: current?.error ?? null,
    reload,
  };
}
