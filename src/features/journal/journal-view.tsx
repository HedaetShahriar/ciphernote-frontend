"use client";

import { IconGlobe, IconPlus, IconWriting } from "@tabler/icons-react";
import { useCallback, useState } from "react";

import {
  PostComposerModal,
  PostReaderModal,
} from "@/components/post-sheet";
import { useToast } from "@/components/toast";
import {
  Badge,
  Button,
  EmptyState,
  ErrorNotice,
  PageHeader,
  PaginationBar,
} from "@/components/ui-kit";
import { api } from "@/lib/api";
import { useRequiredUser } from "@/lib/auth-context";
import { usePagedQuery } from "@/hooks/use-paged-query";
import type { Post, PostInput } from "@/lib/types";

import { JournalRow } from "./components/journal-row";
import { JournalSkeleton } from "./components/journal-skeleton";

const PAGE_SIZE = 6;

export function JournalView() {
  const user = useRequiredUser();
  const { toast } = useToast();
  const [composerOpen, setComposerOpen] = useState(false);
  const [readerPost, setReaderPost] = useState<Post | null>(null);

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
    goToPage,
    reload,
  } = usePagedQuery(loadPosts, {
    pageSize: PAGE_SIZE,
    queryKey: user.id,
  });

  const handleCreate = async (input: PostInput) => {
    const created = await api.posts.create(input);

    setComposerOpen(false);
    toast({
      title: "Post published",
      description: "It now has a public link.",
      tone: "success",
    });

    setReaderPost({
      ...created,
      author: { _id: user.id, name: user.name },
    });

    if (page === 1) reload();
    else goToPage(1);
  };

  return (
    <div>
      <PageHeader
        title="Journal"
        description="Publish a post when you want a public link."
        actions={
          <Button
            variant="accent"
            onClick={() => setComposerOpen(true)}
            iconLeft={<IconPlus size={17} stroke={2} />}
          >
            Write a post
          </Button>
        }
      />

      <div className="mt-7 flex flex-col gap-4 rounded-[1.25rem] border border-line bg-paper-raised p-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3">
          <span className="grid size-10 shrink-0 place-items-center rounded-full bg-sage-soft text-forest">
            <IconGlobe size={18} stroke={1.7} />
          </span>
          <div>
            <p className="text-sm font-medium text-ink">Public posts</p>
            <p className="mt-1 max-w-xl text-[13px] leading-5 text-ink-soft">
              Published posts get a public link. Everything else stays in your
              workspace.
            </p>
          </div>
        </div>
        <Badge tone="user">Public</Badge>
      </div>

      <div className="mt-9">
        {error ? (
          <ErrorNotice
            title="Couldn't load posts"
            message={error}
            onRetry={reload}
          />
        ) : loading ? (
          <JournalSkeleton />
        ) : posts.length === 0 ? (
          <EmptyState
            icon={<IconWriting size={24} stroke={1.6} />}
            title="No posts yet."
            description="Write a post when you have something to share."
            action={
              <Button
                onClick={() => setComposerOpen(true)}
                iconLeft={<IconPlus size={16} stroke={2} />}
              >
                Write a post
              </Button>
            }
          />
        ) : (
          <div className="border-t border-line">
            {posts.map((post, index) => (
              <JournalRow
                key={post._id}
                post={post}
                position={(page - 1) * PAGE_SIZE + index + 1}
                onOpen={() => setReaderPost(post)}
              />
            ))}
          </div>
        )}
      </div>

      {pagination && !loading && !error && pagination.total > 0 ? (
        <PaginationBar pagination={pagination} onPageChange={goToPage} />
      ) : null}

      {composerOpen ? (
        <PostComposerModal
          onClose={() => setComposerOpen(false)}
          onSubmit={handleCreate}
          authorName={user.name}
        />
      ) : null}

      {readerPost ? (
        <PostReaderModal
          post={readerPost}
          onClose={() => setReaderPost(null)}
        />
      ) : null}
    </div>
  );
}
