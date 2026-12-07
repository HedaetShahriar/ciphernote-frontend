"use client";

import {
  IconChevronLeft,
  IconChevronRight,
} from "@tabler/icons-react";
import { useMemo } from "react";

import { Button as ShadcnButton } from "@/components/ui/button";
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
} from "@/components/ui/pagination";
import { cn } from "@/lib/utils";
import type { Pagination as PaginationData } from "@/lib/types";

const buildPageNumbers = (
  current: number,
  total: number,
): Array<number | "ellipsis"> => {
  if (total <= 7) {
    return Array.from({ length: total }, (_, index) => index + 1);
  }

  const pages: Array<number | "ellipsis"> = [1];
  const start = Math.max(2, current - 1);
  const end = Math.min(total - 1, current + 1);

  if (start > 2) pages.push("ellipsis");
  for (let page = start; page <= end; page += 1) pages.push(page);
  if (end < total - 1) pages.push("ellipsis");
  pages.push(total);

  return pages;
};

export function PaginationBar({
  pagination,
  onPageChange,
  className,
}: {
  pagination: PaginationData;
  onPageChange: (page: number) => void;
  className?: string;
}) {
  const pages = useMemo(
    () => buildPageNumbers(pagination.page, pagination.totalPages),
    [pagination.page, pagination.totalPages],
  );

  const start =
    pagination.total === 0 ? 0 : (pagination.page - 1) * pagination.limit + 1;
  const end = Math.min(pagination.total, pagination.page * pagination.limit);

  return (
    <div
      className={cn(
        "mt-10 flex flex-col gap-4 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between",
        className,
      )}
    >
      <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
        {pagination.total === 0
          ? "No entries"
          : `Showing ${start}–${end} of ${pagination.total}`}
      </p>

      <Pagination className="mx-0 w-auto justify-start sm:justify-end">
        <PaginationContent>
          <PaginationItem>
            <ShadcnButton
              type="button"
              variant="outline"
              size="icon-sm"
              onClick={() => onPageChange(pagination.page - 1)}
              disabled={!pagination.hasPrevPage}
              aria-label="Previous page"
            >
              <IconChevronLeft size={15} stroke={1.8} />
            </ShadcnButton>
          </PaginationItem>

          <PaginationItem className="sm:hidden">
            <span className="px-2 font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
              {pagination.page} / {pagination.totalPages}
            </span>
          </PaginationItem>

          {pages.map((page, index) =>
            page === "ellipsis" ? (
              <PaginationItem
                key={`ellipsis-${index}`}
                className="hidden sm:block"
              >
                <PaginationEllipsis />
              </PaginationItem>
            ) : (
              <PaginationItem key={page} className="hidden sm:block">
                <ShadcnButton
                  type="button"
                  variant={page === pagination.page ? "default" : "ghost"}
                  size="icon-sm"
                  onClick={() => onPageChange(page)}
                  aria-current={page === pagination.page ? "page" : undefined}
                  className="font-mono text-[11px]"
                >
                  {String(page).padStart(2, "0")}
                </ShadcnButton>
              </PaginationItem>
            ),
          )}

          <PaginationItem>
            <ShadcnButton
              type="button"
              variant="outline"
              size="icon-sm"
              onClick={() => onPageChange(pagination.page + 1)}
              disabled={!pagination.hasNextPage}
              aria-label="Next page"
            >
              <IconChevronRight size={15} stroke={1.8} />
            </ShadcnButton>
          </PaginationItem>
        </PaginationContent>
      </Pagination>
    </div>
  );
}
