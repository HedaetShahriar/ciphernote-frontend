"use client";

import {
  IconArrowLeft,
  IconArrowUpRight,
  IconGlobe,
  IconLock,
} from "@tabler/icons-react";
import Link from "next/link";
import { useCallback } from "react";

import { Brand } from "@/components/brand";
import { CopyLinkButton } from "@/components/copy-link-button";
import { Avatar, Badge, Button, ErrorNotice } from "@/components/ui-kit";
import { Separator } from "@/components/ui/separator";
import { api } from "@/lib/api";
import { useAsyncData } from "@/hooks/use-async-data";
import { formatLongDate, getPostAuthorName, readingTime } from "@/lib/format";

import { PostSkeleton } from "./components/post-skeleton";

export function PublicPostView({ postId }: { postId: string }) {
  const loadPost = useCallback(() => api.posts.get(postId), [postId]);
  const { data: post, loading, error, reload } = useAsyncData(
    loadPost,
    postId,
  );

  return (
    <div className="min-h-[100svh]">
      <header className="mx-auto flex w-full max-w-5xl items-center justify-between gap-4 px-5 py-5 sm:px-8">
        <Brand />
        <div className="flex items-center gap-3">
          <Badge tone="outline" className="hidden sm:inline-flex">
            <IconGlobe size={10} stroke={1.8} />
            Public post
          </Badge>
          <Button asChild variant="ghost" size="sm">
            <Link href="/">
              <IconArrowLeft size={14} stroke={1.8} />
              Ciphernote
            </Link>
          </Button>
        </div>
      </header>

      <main className="mx-auto w-full max-w-3xl px-5 pb-20 pt-10 sm:px-8 sm:pt-16">
        {loading ? (
          <PostSkeleton />
        ) : error ? (
          <div className="rounded-[1.5rem] border border-line bg-paper-raised p-8 sm:p-10">
            <span className="grid size-12 place-items-center rounded-full bg-paper-deep text-forest">
              <IconLock size={20} stroke={1.7} />
            </span>
            <h1 className="mt-6 text-3xl font-semibold tracking-[-0.04em] text-ink">
              Post not found.
            </h1>
            <ErrorNotice
              message={error}
              onRetry={reload}
              className="mt-5 border-0 bg-transparent p-0"
            />
            <div className="mt-6 flex flex-wrap gap-2">
              <Button asChild variant="secondary">
                <Link href="/">Back to Ciphernote</Link>
              </Button>
            </div>
          </div>
        ) : post ? (
          <>
            <article>
              <div className="flex flex-wrap items-center gap-3 font-mono text-[9px] uppercase tracking-[0.16em] text-muted-foreground">
                <span className="inline-flex items-center gap-1.5">
                  <IconGlobe size={11} stroke={1.7} />
                  Public post
                </span>
                <span className="size-1 rounded-full bg-line-strong" />
                <span>{formatLongDate(post.createdAt)}</span>
                <span className="size-1 rounded-full bg-line-strong" />
                <span>{readingTime(post.content)}</span>
              </div>

              <h1 className="mt-6 text-balance font-serif text-[2.8rem] leading-[1.02] tracking-[-0.02em] text-ink sm:text-[3.8rem]">
                {post.title}
              </h1>

              <div className="mt-8 flex items-center gap-3">
                <Avatar name={getPostAuthorName(post.author)} />
                <div>
                  <p className="text-sm font-medium text-ink">
                    {getPostAuthorName(post.author)}
                  </p>
                  <p className="mt-0.5 font-mono text-[9px] uppercase tracking-[0.13em] text-muted-foreground">
                    Writing on Ciphernote
                  </p>
                </div>
              </div>

              <Separator className="my-8" />

              <div className="whitespace-pre-wrap font-serif text-[1.18rem] leading-[1.8] text-ink-soft sm:text-[1.25rem]">
                {post.content}
              </div>

              <div className="mt-10 flex flex-wrap items-center gap-2 border-t border-line pt-6">
                <CopyLinkButton
                  path={`/p/${post._id}`}
                  variant="secondary"
                  size="sm"
                />
                <Button asChild variant="ghost" size="sm">
                  <Link href="/">
                    <IconArrowUpRight size={14} stroke={1.8} />
                    Start with Ciphernote
                  </Link>
                </Button>
              </div>
            </article>

            <section className="grain-dark on-dark relative mt-16 overflow-hidden rounded-[1.6rem] border border-forest p-8 text-cream sm:p-10">
              <div className="relative z-10 max-w-md">
                <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-lime/80">
                  Ciphernote
                </p>
                <h2 className="mt-3 text-3xl font-semibold leading-[1.02] tracking-[-0.045em] text-cream sm:text-4xl">
                  Start your own workspace.
                </h2>
                <p className="mt-3 text-[13px] leading-6 text-cream/60">
                  Notes, a journal, and the people you write with.
                </p>
                <Button asChild variant="accent" className="mt-6">
                  <Link href="/">
                    Start with Ciphernote
                    <IconArrowUpRight size={15} stroke={1.8} />
                  </Link>
                </Button>
              </div>
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-8 right-6 font-serif text-[10rem] leading-none text-cream/[0.06]"
              >
                C
              </span>
            </section>
          </>
        ) : null}
      </main>
    </div>
  );
}
