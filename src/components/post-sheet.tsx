"use client";

import { IconArrowUpRight, IconGlobe } from "@tabler/icons-react";
import Link from "next/link";
import { useState } from "react";

import { CopyLinkButton } from "@/components/copy-link-button";
import { getErrorMessage } from "@/lib/api";
import {
  formatDate,
  getPostAuthorName,
  readingTime,
} from "@/lib/format";
import type { Post, PostInput } from "@/lib/types";

import {
  Badge,
  Button,
  FormError,
  Modal,
  TextAreaField,
  TextField,
} from "./ui-kit";

export function PostComposerModal({
  onClose,
  onSubmit,
  authorName,
}: {
  onClose: () => void;
  onSubmit: (input: PostInput) => Promise<void>;
  authorName: string;
}) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    setFieldErrors({});

    const nextErrors: Record<string, string> = {};

    if (!title.trim()) nextErrors.title = "Give this post a title.";
    if (!content.trim()) nextErrors.content = "Write something before publishing.";

    if (Object.keys(nextErrors).length > 0) {
      setFieldErrors(nextErrors);
      return;
    }

    setSaving(true);

    try {
      await onSubmit({ title: title.trim(), content: content.trim() });
    } catch (submitError) {
      setError(getErrorMessage(submitError));
    } finally {
      setSaving(false);
    }
  };

  return (
    <Modal
      open
      onClose={onClose}
      title="Write a public post"
      description="Published posts can be read by anyone with the link."
      size="lg"
      footer={
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="inline-flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.14em] text-muted-foreground">
            <IconGlobe size={12} stroke={1.7} />
            Public post
          </p>
          <div className="flex items-center justify-end gap-2">
            <Button variant="ghost" onClick={onClose}>
              Cancel
            </Button>
            <Button
              type="submit"
              form="post-composer-form"
              loading={saving}
              iconLeft={<IconArrowUpRight size={16} stroke={1.8} />}
            >
              Publish post
            </Button>
          </div>
        </div>
      }
    >
      <form
        id="post-composer-form"
        onSubmit={handleSubmit}
        noValidate
        className="grid gap-5"
      >
        <div className="flex items-center justify-between gap-3 rounded-xl border border-line bg-paper px-3.5 py-3">
          <div>
            <p className="text-[12px] font-medium text-ink">By {authorName}</p>
            <p className="mt-0.5 text-[11px] text-muted-foreground">
              Only this post will be public.
            </p>
          </div>
          <Badge tone="user">Author</Badge>
        </div>

        <TextField
          label="Title"
          placeholder="Post title"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          error={fieldErrors.title}
          maxLength={200}
          autoFocus
          data-dialog-autofocus
        />

        <TextAreaField
          label="Post"
          placeholder="Write your post."
          value={content}
          onChange={(event) => setContent(event.target.value)}
          error={fieldErrors.content}
          hint={`${content.length} / 50000`}
          maxLength={50000}
          rows={10}
          textAreaClassName="min-h-[16rem] font-serif text-[1.05rem] leading-[1.75]"
        />

        <FormError message={error} />
      </form>
    </Modal>
  );
}

export function PostReaderModal({
  post,
  onClose,
  extraAction,
}: {
  post: Post;
  onClose: () => void;
  extraAction?: React.ReactNode;
}) {
  const author = getPostAuthorName(post.author);

  return (
    <Modal
      open
      onClose={onClose}
      size="xl"
      title="Public post"
      headerActions={extraAction}
      footer={
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="inline-flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.14em] text-muted-foreground">
            <IconGlobe size={12} stroke={1.7} />
            Public post
          </p>
          <div className="flex flex-wrap items-center justify-end gap-2">
            <CopyLinkButton
              path={`/p/${post._id}`}
              variant="secondary"
              size="sm"
            />
            <Button asChild variant="secondary" size="sm">
              <Link href={`/p/${post._id}`} target="_blank">
                <IconArrowUpRight size={14} stroke={1.8} />
                Open page
              </Link>
            </Button>
            <Button onClick={onClose}>Close</Button>
          </div>
        </div>
      }
    >
      <article className="mx-auto max-w-2xl">
        <div className="flex flex-wrap items-center gap-3 font-mono text-[9px] uppercase tracking-[0.14em] text-muted-foreground">
          <span>{author}</span>
          <span className="size-1 rounded-full bg-line-strong" />
          <span>{formatDate(post.createdAt)}</span>
          <span className="size-1 rounded-full bg-line-strong" />
          <span>{readingTime(post.content)}</span>
        </div>

        <h1 className="mt-5 text-balance font-serif text-[2.3rem] leading-[1.04] tracking-[-0.015em] text-ink md:text-[3rem]">
          {post.title}
        </h1>

        <div className="mt-7 border-t border-line pt-7">
          <div className="whitespace-pre-wrap font-serif text-[1.14rem] leading-[1.8] text-ink-soft">
            {post.content}
          </div>
        </div>
      </article>
    </Modal>
  );
}
