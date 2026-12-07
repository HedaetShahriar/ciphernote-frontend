"use client";

import { IconPlus, IconUsers } from "@tabler/icons-react";
import { useCallback, useState } from "react";

import { useConfirm } from "@/components/confirm";
import { useToast } from "@/components/toast";
import { UserFormModal } from "@/components/user-form";
import { UserPostsSheet } from "@/components/user-posts-sheet";
import {
  Badge,
  Button,
  EmptyState,
  ErrorNotice,
  NoResults,
  PageHeader,
  PaginationBar,
  SearchField,
} from "@/components/ui-kit";
import { api, getErrorMessage } from "@/lib/api";
import { useAuth, useRequiredUser } from "@/lib/auth-context";
import { usePagedQuery } from "@/hooks/use-paged-query";
import { useSearchFilter } from "@/hooks/use-search-filter";
import type { User } from "@/lib/types";

import { PeopleSkeleton } from "./components/people-skeleton";
import { PeopleTable } from "./components/people-table";

const PAGE_SIZE = 8;

const memberSearchText = (member: User): string =>
  [member.name, member.email, member.role, ...member.interests].join(" ");

export function PeopleView() {
  const { setUser } = useAuth();
  const user = useRequiredUser();
  const { toast } = useToast();
  const { confirm } = useConfirm();

  const [formOpen, setFormOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [postsUser, setPostsUser] = useState<User | null>(null);

  const loadUsers = useCallback(
    (page: number, limit: number) => api.users.list(page, limit),
    [],
  );

  const {
    items: users,
    pagination,
    page,
    loading,
    error,
    goToPage,
    reload,
  } = usePagedQuery(loadUsers, { pageSize: PAGE_SIZE });

  const {
    query,
    setQuery,
    clear: clearQuery,
    normalizedQuery,
    filteredItems: visibleUsers,
  } = useSearchFilter(users, memberSearchText);

  const openCreate = () => {
    setEditingUser(null);
    setFormOpen(true);
  };

  const closeForm = () => {
    setFormOpen(false);
    setEditingUser(null);
  };

  const handleSaved = (saved: User, mode: "create" | "edit") => {
    closeForm();

    if (saved.id === user.id) setUser(saved);

    toast({
      title: mode === "create" ? "Member added" : "Member updated",
      description:
        mode === "create"
          ? `${saved.name} can now sign in.`
          : "The member was updated.",
      tone: "success",
    });

    if (mode === "create") {
      if (page === 1) reload();
      else goToPage(1);
    } else {
      reload();
    }
  };

  const handleToggleRole = async (member: User) => {
    if (member.id === user.id) return;

    const nextRole = member.role === "Admin" ? "User" : "Admin";
    const promoting = nextRole === "Admin";

    const approved = await confirm({
      title: promoting
        ? `Promote ${member.name} to Admin?`
        : `Demote ${member.name} to User?`,
      description: promoting
        ? "They will be able to manage members, view every note, and open the interests view."
        : "They will immediately lose admin-only views and member management, and their current access tokens will be revoked.",
      confirmLabel: promoting ? "Promote to Admin" : "Demote to User",
      tone: promoting ? "default" : "danger",
    });

    if (!approved) return;

    try {
      const saved = await api.users.update(member.id, { role: nextRole });

      if (saved.id === user.id) setUser(saved);

      toast({
        title: promoting ? "Member promoted" : "Member demoted",
        description: `${saved.name} is now ${promoting ? "an Admin" : "a User"}.`,
        tone: "success",
      });

      reload();
    } catch (roleError) {
      toast({
        title: "Could not change this member's role",
        description: getErrorMessage(roleError),
        tone: "error",
      });
    }
  };

  const handleDelete = async (member: User) => {
    if (member.id === user.id) return;

    const approved = await confirm({
      title: `Remove ${member.name}?`,
      description:
        "This deletes the account and all of its notes and posts. This can't be undone.",
      confirmLabel: "Delete member",
      tone: "danger",
    });

    if (!approved) return;

    try {
      await api.users.delete(member.id);
      toast({
        title: "Member deleted",
        description: "The account and its content were deleted.",
        tone: "success",
      });

      if (users.length === 1 && page > 1) {
        goToPage(page - 1);
      } else {
        reload();
      }
    } catch (deleteError) {
      toast({
        title: "Could not remove this member",
        description: getErrorMessage(deleteError),
        tone: "error",
      });
    }
  };

  return (
    <div>
      <PageHeader
        title="People"
        description="Add members, change roles, and review public posts."
        actions={
          <Button
            variant="accent"
            onClick={openCreate}
            iconLeft={<IconPlus size={17} stroke={2} />}
          >
            Add member
          </Button>
        }
      />

      <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <SearchField
          value={query}
          onChange={setQuery}
          onClear={clearQuery}
          placeholder="Filter the directory…"
          ariaLabel="Filter members on this page"
        />

        <div className="flex items-center gap-3">
          <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted-foreground tnum">
            {loading
              ? "Loading members…"
              : normalizedQuery
                ? `${visibleUsers.length} matches on this page`
                : `${pagination?.total ?? 0} ${
                    pagination?.total === 1 ? "member" : "members"
                  }`}
          </p>
          <Badge tone="admin">Admin</Badge>
        </div>
      </div>

      <div className="mt-7">
        {error ? (
          <ErrorNotice
            title="Couldn't load members"
            message={error}
            onRetry={reload}
          />
        ) : loading ? (
          <PeopleSkeleton />
        ) : users.length === 0 ? (
          <EmptyState
            icon={<IconUsers size={24} stroke={1.6} />}
            title="No members yet."
            description="Add the first member to get started."
            action={
              <Button
                onClick={openCreate}
                iconLeft={<IconPlus size={16} stroke={2} />}
              >
                Add member
              </Button>
            }
          />
        ) : visibleUsers.length === 0 ? (
          <NoResults
            title="No members match this filter"
            description="Try a name, email address, role, or interest."
            action={
              <Button variant="secondary" size="sm" onClick={clearQuery}>
                Clear filter
              </Button>
            }
          />
        ) : (
          <PeopleTable
            users={visibleUsers}
            currentUserId={user.id}
            onViewPosts={setPostsUser}
            onEdit={(member) => {
              setEditingUser(member);
              setFormOpen(true);
            }}
            onToggleRole={(member) => void handleToggleRole(member)}
            onDelete={(member) => void handleDelete(member)}
          />
        )}
      </div>

      {pagination && !loading && !error && pagination.total > 0 ? (
        <PaginationBar pagination={pagination} onPageChange={goToPage} />
      ) : null}

      {formOpen ? (
        <UserFormModal
          key={editingUser?.id ?? "new"}
          editingUser={editingUser}
          currentUser={user}
          onClose={closeForm}
          onSaved={handleSaved}
        />
      ) : null}

      {postsUser ? (
        <UserPostsSheet
          key={postsUser.id}
          user={postsUser}
          onClose={() => setPostsUser(null)}
        />
      ) : null}
    </div>
  );
}
