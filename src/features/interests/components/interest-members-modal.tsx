import { useState } from "react";

import {
  Avatar,
  Button,
  FormError,
  Modal,
  PaginationBar,
  RoleBadge,
} from "@/components/ui-kit";
import { api, getErrorMessage } from "@/lib/api";
import { pluralize, titleCase } from "@/lib/format";
import type { InterestGroup, InterestGroupUser } from "@/lib/types";

export function InterestMembersModal({
  group,
  membersPageSize,
  onClose,
}: {
  group: InterestGroup;
  membersPageSize: number;
  onClose: () => void;
}) {
  const [current, setCurrent] = useState(group);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadPage = async (page: number) => {
    if (
      loading ||
      page === current.usersPagination.page ||
      page < 1 ||
      page > current.usersPagination.totalPages
    ) {
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const result = await api.users.groupedByInterests(1, 1, {
        interest: group._id,
        usersPage: page,
        usersLimit: membersPageSize,
      });
      const next = result.items[0];

      if (!next) {
        setError("This interest is no longer available.");
        return;
      }

      setCurrent(next);
    } catch (loadError) {
      setError(getErrorMessage(loadError));
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal
      open
      onClose={onClose}
      size="md"
      title={titleCase(group._id)}
      description={`${pluralize(current.userCount, "member")} share this interest.`}
      footer={
        <div className="flex items-center justify-between gap-3">
          <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-muted-foreground">
            {loading ? "Loading members…" : `${current.userCount} total`}
          </p>
          <Button onClick={onClose}>Close</Button>
        </div>
      }
    >
      {error ? <FormError message={error} /> : null}

      <ul
        className={
          loading
            ? "divide-y divide-line opacity-60 transition-opacity"
            : "divide-y divide-line"
        }
      >
        {current.users.map((member) => (
          <MemberRow key={member._id} member={member} />
        ))}
      </ul>

      {current.usersPagination.totalPages > 1 ? (
        <PaginationBar
          pagination={current.usersPagination}
          onPageChange={(page) => {
            if (!loading) void loadPage(page);
          }}
          className="mt-6 pt-4"
        />
      ) : null}
    </Modal>
  );
}

function MemberRow({ member }: { member: InterestGroupUser }) {
  return (
    <li className="flex items-center gap-3 py-3 first:pt-0 last:pb-0">
      <Avatar name={member.name} />
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-medium text-ink">{member.name}</p>
        <p className="mt-0.5 truncate text-[12px] text-muted-foreground">
          {member.email}
        </p>
      </div>
      <RoleBadge role={member.role} />
    </li>
  );
}
