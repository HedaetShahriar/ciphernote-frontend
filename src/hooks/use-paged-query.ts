"use client";

import { useCallback, useEffect, useState } from "react";

import { getErrorMessage } from "@/lib/api";
import type { PagedResult, Pagination } from "@/lib/types";

interface QuerySnapshot<T> {
  key: string;
  items: T[];
  pagination: Pagination | null;
  error: string | null;
}

interface UsePagedQueryOptions {
  pageSize: number;
  /** Changes when the underlying resource changes (e.g. a user id). */
  queryKey?: string;
  enabled?: boolean;
  scrollOnPageChange?: boolean;
}

export interface UsePagedQueryResult<T> {
  items: T[];
  pagination: Pagination | null;
  page: number;
  loading: boolean;
  error: string | null;
  setPage: (page: number) => void;
  goToPage: (page: number) => void;
  reload: () => void;
  reset: () => void;
}

/**
 * Owns pagination, loading and error state for a paged API resource.
 *
 * State is keyed by the current request so that loading can be derived
 * during render instead of being set synchronously inside an effect.
 */
export function usePagedQuery<T>(
  load: (page: number, limit: number) => Promise<PagedResult<T>>,
  {
    pageSize,
    queryKey = "default",
    enabled = true,
    scrollOnPageChange = true,
  }: UsePagedQueryOptions,
): UsePagedQueryResult<T> {
  const [page, setPageState] = useState(1);
  const [reloadKey, setReloadKey] = useState(0);
  const [snapshot, setSnapshot] = useState<QuerySnapshot<T> | null>(null);

  const requestKey = `${queryKey}:${page}:${pageSize}:${reloadKey}`;

  useEffect(() => {
    if (!enabled) return;

    let cancelled = false;

    load(page, pageSize)
      .then((result) => {
        if (cancelled) return;

        setSnapshot({
          key: requestKey,
          items: result.items,
          pagination: result.pagination,
          error: null,
        });
      })
      .catch((error) => {
        if (cancelled) return;

        setSnapshot((current) => ({
          key: requestKey,
          items: current?.items ?? [],
          pagination: current?.pagination ?? null,
          error: getErrorMessage(error),
        }));
      });

    return () => {
      cancelled = true;
    };
  }, [enabled, load, page, pageSize, requestKey]);

  const setPage = useCallback((nextPage: number) => {
    setPageState(Math.max(1, nextPage));
  }, []);

  const goToPage = useCallback(
    (nextPage: number) => {
      setPage(nextPage);

      if (scrollOnPageChange) {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    },
    [scrollOnPageChange, setPage],
  );

  const reload = useCallback(() => {
    setReloadKey((current) => current + 1);
  }, []);

  const reset = useCallback(() => {
    setPageState(1);
    setReloadKey((current) => current + 1);
  }, []);

  const current = snapshot?.key === requestKey ? snapshot : null;

  return {
    items: current?.items ?? snapshot?.items ?? [],
    pagination: current?.pagination ?? null,
    page,
    loading: enabled && !current,
    error: current?.error ?? null,
    setPage,
    goToPage,
    reload,
    reset,
  };
}
