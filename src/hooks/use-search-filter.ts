"use client";

import { useCallback, useMemo, useState } from "react";

export interface UseSearchFilterResult<T> {
  query: string;
  setQuery: (value: string) => void;
  clear: () => void;
  normalizedQuery: string;
  filteredItems: T[];
}

/** Client-side filtering for a page of already-fetched results. */
export function useSearchFilter<T>(
  items: T[],
  getSearchText: (item: T) => string,
): UseSearchFilterResult<T> {
  const [query, setQuery] = useState("");
  const normalizedQuery = query.trim().toLowerCase();

  const filteredItems = useMemo(
    () =>
      normalizedQuery
        ? items.filter((item) =>
            getSearchText(item).toLowerCase().includes(normalizedQuery),
          )
        : items,
    [getSearchText, items, normalizedQuery],
  );

  const clear = useCallback(() => setQuery(""), []);

  return {
    query,
    setQuery,
    clear,
    normalizedQuery,
    filteredItems,
  };
}
