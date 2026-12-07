import type { ApiEnvelope, PagedResult, Pagination } from "../types";

export const paginationQuery = (page: number, limit: number): string =>
  `?${new URLSearchParams({
    page: String(page),
    limit: String(limit),
  }).toString()}`;

export const fallbackPagination = <T>(
  items: T[],
  page: number,
  limit: number,
): Pagination => {
  const totalPages = Math.max(1, Math.ceil(items.length / limit));

  return {
    page,
    limit,
    total: items.length,
    totalPages,
    hasNextPage: page < totalPages,
    hasPrevPage: page > 1,
  };
};

export const paged = <T>(
  envelope: ApiEnvelope<T[]>,
  page: number,
  limit: number,
): PagedResult<T> => ({
  items: envelope.data,
  pagination:
    envelope.pagination ?? fallbackPagination(envelope.data, page, limit),
});
