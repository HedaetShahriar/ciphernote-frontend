"use client";

import {
  IconArrowLeft,
  IconArrowUpRight,
  IconWorld,
} from "@tabler/icons-react";
import Link from "next/link";
import { useCallback, useState } from "react";

import { CopyLinkButton } from "@/components/copy-link-button";
import { useToast } from "@/components/toast";
import { api } from "@/lib/api";
import {
  formatDate,
  getPostAuthorName,
  readingTime,
  truncate,
} from "@/lib/format";
import { usePagedQuery } from "@/hooks/use-paged-query";
import type { Post, User } from "@/lib/types";

import {
  Button,
  ErrorNotice,
  Modal,
  Skeleton,
} from "./ui-kit";

const PAGE_SIZE = 10;

export function UserPostsSheet({
  user,
  onClose,
}: {
  user: User;
  onClose: () => void;
}) {
  const { toast } = useToast();
  const [selected, setSelected] = useState<Post | null>(null);

  const loadPosts = useCallback(
    (page: number, limit: number) => api.posts.listByUser(user.id, page, limit),
    [user.id],
  );

  const {
    items: posts,
    pagination,
    page,
    loading,
    error,
    setPage,
    reload,
  } = usePagedQuery(loadPosts, {
    pageSize: PAGE_SIZE,
    queryKey: user.id,
    scrollOnPageChange: false,
  });

  const copyError = () => {
    toast({
      title: "Could not copy the link",
      description: "Open the page and copy the URL from your browser.",
      tone: "error",
    });
  };

  const headerActions = selected ? (
    <Button
      variant="ghost"
      size="sm"
      onClick={() => setSelected(null)}
      iconLeft={<IconArrowLeft size={14} stroke={1.8} />}
    >
      All posts
    </Button>
  ) : undefined;

  const footer = selected ? (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <p className="inline-flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.14em] text-muted-foreground">
        <IconWorld size={12} stroke={1.7} />
        Public post
      </p>
      <div className="flex flex-wrap items-center justify-end gap-2">
        <CopyLinkButton
          path={`/p/${selected._id}`}
          variant="secondary"
          size="sm"
          onCopied={() =>
            toast({
              title: "Public link copied",
              description: "Paste it anywhere you want to share the post.",
              tone: "success",
            })
          }
          onCopyError={copyError}
        />
        <Button asChild variant="secondary" size="sm">
          <Link href={`/p/${selected._id}`} target="_blank">
            <IconArrowUpRight size={14} stroke={1.8} />
            Open page
          </Link>
        </Button>
        <Button onClick={onClose}>Close</Button>
      </div>
    </div>
  ) : (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-center gap-2">
        {pagination && pagination.total > 0 ? (
          <>
            <Button
              variant="secondary"
              size="sm"
              disabled={!pagination.hasPrevPage}
              onClick={() => setPage(page - 1)}
            >
              Previous
            </Button>
            <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-muted-foreground">
              {pagination.page} / {pagination.totalPages}
            </span>
            <Button
              variant="secondary"
              size="sm"
              disabled={!pagination.hasNextPage}
              onClick={() => setPage(page + 1)}
            >
              Next
            </Button>
          </>
        ) : (
          <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-muted-foreground">
            {loading ? "Loading posts…" : "No public posts"}
          </span>
        )}
      </div>
      <div className="flex items-center justify-end gap-2">
        <Button variant="secondary" size="sm" onClick={reload}>
          Refresh
        </Button>
        <Button onClick={onClose}>Close</Button>
      </div>
    </div>
  );

  return (
    <Modal
      open
      onClose={onClose}
      title={selected ? selected.title : `Posts by ${user.name}`}
      description={
        selected
          ? `${getPostAuthorName(selected.author)} · ${formatDate(selected.createdAt)}`
          : loading
            ? "Loading public posts…"
            : `${pagination?.total ?? 0} public ${
                pagination?.total === 1 ? "post" : "posts"
              }`
      }
      headerActions={headerActions}
      size="lg"
      footer={footer}
    >
      {selected ? (
        <article className="mx-auto max-w-2xl">
          <div className="flex flex-wrap items-center gap-3 font-mono text-[9px] uppercase tracking-[0.14em] text-muted-foreground">
            <span>{user.name}</span>
            <span className="size-1 rounded-full bg-line-strong" />
            <span>{formatDate(selected.createdAt)}</span>
            <span className="size-1 rounded-full bg-line-strong" />
            <span>{readingTime(selected.content)}</span>
          </div>
          <h2 className="mt-4 font-serif text-[2rem] leading-[1.06] text-ink md:text-[2.5rem]">
            {selected.title}
          </h2>
          <div className="mt-6 whitespace-pre-wrap border-t border-line pt-6 font-serif text-[1.1rem] leading-[1.8] text-ink-soft">
            {selected.content}
          </div>
        </article>
      ) : error ? (
        <ErrorNotice
          title="Could not load these posts"
          message={error}
          onRetry={reload}
        />
      ) : loading ? (
        <div className="grid gap-3">
          {[1, 2, 3, 4].map((item) => (
            <div key={item} className="rounded-xl border border-line px-4 py-4">
              <Skeleton className="h-2.5 w-24" />
              <Skeleton className="mt-3 h-6 w-3/5" />
              <Skeleton className="mt-2 h-3 w-4/5" />
            </div>
          ))}
        </div>
      ) : posts.length === 0 ? (
        <div className="py-16 text-center">
          <span className="mx-auto grid size-12 place-items-center rounded-full bg-sage-soft text-forest">
            <IconWorld size={20} stroke={1.7} />
          </span>
          <p className="mt-4 text-lg font-medium text-ink">
            No public posts yet.
          </p>
          <p className="mt-1 text-sm text-muted-foreground">
            {user.name.split(" ")[0]} hasn&apos;t published anything.
          </p>
        </div>
      ) : (
        <div className="divide-y divide-line">
          {posts.map((post) => (
            <button
              key={post._id}
              type="button"
              onClick={() => setSelected(post)}
              className="group flex w-full items-center gap-4 px-2 py-4 text-left transition-colors hover:bg-paper"
            >
              <div className="min-w-0 flex-1">
                <p className="font-mono text-[8.5px] uppercase tracking-[0.14em] text-muted-foreground">
                  {formatDate(post.createdAt)} · {readingTime(post.content)}
                </p>
                <p className="mt-1.5 truncate font-serif text-[1.2rem] text-ink">
                  {post.title}
                </p>
                <p className="mt-1 line-clamp-1 text-[12px] text-muted-foreground">
                  {truncate(post.content, 130)}
                </p>
              </div>
              <span className="grid size-8 shrink-0 place-items-center rounded-full border border-line-strong text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                <IconArrowUpRight size={14} stroke={1.8} />
              </span>
            </button>
          ))}
        </div>
      )}
    </Modal>
  );
}
