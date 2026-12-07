"use client";

import { IconCompass, IconLock } from "@tabler/icons-react";
import { useCallback, useState } from "react";

import {
  Badge,
  EmptyState,
  ErrorNotice,
  PageHeader,
  PaginationBar,
} from "@/components/ui-kit";
import { api } from "@/lib/api";
import { usePagedQuery } from "@/hooks/use-paged-query";
import { pluralize } from "@/lib/format";
import type { InterestGroup } from "@/lib/types";

import { InterestCard } from "./components/interest-card";
import { InterestMembersModal } from "./components/interest-members-modal";
import { InterestsSkeleton } from "./components/interests-skeleton";

const PAGE_SIZE = 9;
const MEMBERS_PAGE_SIZE = 10;

export function InterestsView() {
  const [selected, setSelected] = useState<InterestGroup | null>(null);

  const loadGroups = useCallback(
    (page: number, limit: number) =>
      api.users.groupedByInterests(page, limit, {
        usersPage: 1,
        usersLimit: MEMBERS_PAGE_SIZE,
      }),
    [],
  );

  const {
    items: groups,
    pagination,
    page,
    loading,
    error,
    goToPage,
    reload,
  } = usePagedQuery(loadGroups, { pageSize: PAGE_SIZE });

  return (
    <div>
      <PageHeader
        title="Interests"
        description="Members grouped by the interests in their profiles."
        actions={<Badge tone="admin">Admin view</Badge>}
      />

      <div className="mt-7 flex flex-wrap items-center justify-between gap-3">
        <p className="inline-flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.16em] text-muted-foreground">
          <IconCompass size={13} stroke={1.7} />
          {loading
            ? "Loading interests…"
            : `${pluralize(pagination?.total ?? 0, "interest")}`}
        </p>
        <p className="inline-flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.14em] text-muted-foreground">
          <IconLock size={11} stroke={1.8} />
          Members only
        </p>
      </div>

      <div className="mt-6">
        {error ? (
          <ErrorNotice
            title="Couldn't load interests"
            message={error}
            onRetry={reload}
          />
        ) : loading ? (
          <InterestsSkeleton />
        ) : groups.length === 0 ? (
          <EmptyState
            icon={<IconCompass size={24} stroke={1.6} />}
            title="No interests yet."
            description="Interests appear when members add them to their profiles."
          />
        ) : (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
            {groups.map((group, index) => (
              <InterestCard
                key={group._id}
                group={group}
                index={(page - 1) * PAGE_SIZE + index}
                onOpen={() => setSelected(group)}
              />
            ))}
          </div>
        )}
      </div>

      {pagination && !loading && !error && pagination.total > 0 ? (
        <PaginationBar pagination={pagination} onPageChange={goToPage} />
      ) : null}

      {selected ? (
        <InterestMembersModal
          group={selected}
          membersPageSize={MEMBERS_PAGE_SIZE}
          onClose={() => setSelected(null)}
        />
      ) : null}
    </div>
  );
}
