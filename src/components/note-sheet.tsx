"use client";

import {
  IconClock,
  IconLock,
  IconPencil,
  IconTrash,
  IconUser,
} from "@tabler/icons-react";
import { useState } from "react";

import { getErrorMessage } from "@/lib/api";
import { formatDate, readingTime, wordCount } from "@/lib/format";
import type { Note, NoteInput } from "@/lib/types";

import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

import { useConfirm } from "./confirm";
import { Badge, Button, FormError, IconButton, Modal } from "./ui-kit";

export type NoteSheetMode = "create" | "read" | "edit";

interface NoteSheetProps {
  mode: NoteSheetMode;
  note: Note | null;
  canEdit: boolean;
  ownerLabel: string;
  onClose: () => void;
  onEdit: () => void;
  onCreate: (input: NoteInput) => Promise<void>;
  onUpdate: (input: NoteInput) => Promise<void>;
  onDelete: () => Promise<void>;
}

export function NoteSheet({
  mode,
  note,
  canEdit,
  ownerLabel,
  onClose,
  onEdit,
  onCreate,
  onUpdate,
  onDelete,
}: NoteSheetProps) {
  const { confirm } = useConfirm();
  const [title, setTitle] = useState(note?.title ?? "");
  const [content, setContent] = useState(note?.content ?? "");
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const readOnly = mode === "read";
  const initialTitle = note?.title ?? "";
  const initialContent = note?.content ?? "";
  const isDirty =
    !readOnly && (title !== initialTitle || content !== initialContent);

  const attemptClose = async () => {
    if (isDirty) {
      const discard = await confirm({
        title: "Discard your changes?",
        description:
          "This note has unsaved edits. Closing now will leave the original version untouched.",
        confirmLabel: "Discard changes",
        cancelLabel: "Keep writing",
        tone: "danger",
      });

      if (!discard) return;
    }

    onClose();
  };

  const handleSave = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    setFieldErrors({});

    const nextErrors: Record<string, string> = {};

    if (!title.trim()) nextErrors.title = "Give this note a title.";
    if (!content.trim()) nextErrors.content = "Write something before saving.";
    if (title.length > 200) nextErrors.title = "Titles are limited to 200 characters.";

    if (Object.keys(nextErrors).length > 0) {
      setFieldErrors(nextErrors);
      return;
    }

    setSaving(true);

    try {
      const input = { title: title.trim(), content: content.trim() };

      if (mode === "create") {
        await onCreate(input);
      } else {
        await onUpdate(input);
      }
    } catch (saveError) {
      setError(getErrorMessage(saveError));
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    setDeleting(true);
    try {
      await onDelete();
    } finally {
      setDeleting(false);
    }
  };

  return (
    <Modal
      open
      onClose={() => void attemptClose()}
      size="xl"
      title={
        readOnly ? (
          "Note"
        ) : mode === "create" ? (
          "New note"
        ) : (
          "Edit note"
        )
      }
      description={
        readOnly ? undefined : "Only you can edit this note."
      }
      headerActions={
        readOnly && canEdit ? (
          <IconButton
            label="Delete note"
            tone="danger"
            onClick={() => void handleDelete()}
            disabled={deleting}
          >
            <IconTrash size={16} stroke={1.7} />
          </IconButton>
        ) : undefined
      }
      bodyClassName="bg-paper-raised"
      footer={
        readOnly ? (
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-4 font-mono text-[9px] uppercase tracking-[0.13em] text-muted-foreground">
              <span className="inline-flex items-center gap-1.5">
                <IconUser size={12} stroke={1.7} />
                {ownerLabel}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <IconClock size={12} stroke={1.7} />
                {readingTime(note?.content ?? "")}
              </span>
              <span>{formatDate(note?.createdAt)}</span>
            </div>
            <div className="flex items-center gap-2">
              {!canEdit ? <Badge tone="outline">Read only</Badge> : null}
              <Button variant="ghost" onClick={onClose}>
                Close
              </Button>
              {canEdit ? (
                <Button
                  onClick={onEdit}
                  iconLeft={<IconPencil size={15} stroke={1.8} />}
                >
                  Edit note
                </Button>
              ) : null}
            </div>
          </div>
        ) : (
          <form onSubmit={handleSave}>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <p className="font-mono text-[9px] uppercase tracking-[0.15em] text-muted-foreground">
                {pluralWords(content)}
              </p>
              <div className="flex items-center gap-2">
                <Button variant="ghost" onClick={() => void attemptClose()}>
                  Cancel
                </Button>
                <Button type="submit" loading={saving}>
                  {mode === "create" ? "Create note" : "Save changes"}
                </Button>
              </div>
            </div>
          </form>
        )
      }
    >
      {readOnly && note ? (
        <article className="mx-auto max-w-2xl">
          <div className="flex flex-wrap items-center gap-3 font-mono text-[9px] uppercase tracking-[0.15em] text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <IconLock size={11} stroke={1.8} />
              Private
            </span>
            <span className="size-1 rounded-full bg-line-strong" />
            <span>{formatDate(note.createdAt)}</span>
            {note.updatedAt !== note.createdAt ? (
              <>
                <span className="size-1 rounded-full bg-line-strong" />
                <span>Edited {formatDate(note.updatedAt)}</span>
              </>
            ) : null}
          </div>

          <h1 className="mt-5 text-balance font-serif text-[2.35rem] leading-[1.04] tracking-[-0.015em] text-ink md:text-[3.1rem]">
            {note.title}
          </h1>

          <div className="mt-7 border-t border-line pt-7">
            <div className="whitespace-pre-wrap font-serif text-[1.14rem] leading-[1.8] text-ink-soft">
              {note.content}
            </div>
          </div>
        </article>
      ) : (
        <form onSubmit={handleSave} className="mx-auto max-w-2xl">
          <div className="flex items-center justify-between gap-4 font-mono text-[9px] uppercase tracking-[0.15em] text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <IconLock size={11} stroke={1.8} />
              Private note
            </span>
            <span>{title.length} / 200</span>
          </div>

          <Input
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            aria-label="Note title"
            aria-invalid={Boolean(fieldErrors.title)}
            placeholder="Untitled note"
            maxLength={200}
            autoFocus
            data-dialog-autofocus
            className="mt-4 h-auto w-full rounded-none border-0 bg-transparent p-0 font-serif text-[2.1rem] leading-[1.08] tracking-[-0.015em] text-ink shadow-none placeholder:text-muted-foreground focus-visible:ring-0 md:text-[2.65rem] dark:bg-transparent"
          />
          {fieldErrors.title ? (
            <p className="mt-2 text-xs text-danger">{fieldErrors.title}</p>
          ) : null}

          <div className="my-5 h-px bg-line" />

          <Textarea
            value={content}
            onChange={(event) => setContent(event.target.value)}
            aria-label="Note content"
            aria-invalid={Boolean(fieldErrors.content)}
            placeholder="Start writing."
            maxLength={50000}
            className="min-h-[36svh] w-full resize-none rounded-none border-0 bg-transparent p-0 font-serif text-[1.14rem] leading-[1.8] text-ink-soft shadow-none placeholder:text-muted-foreground focus-visible:ring-0 dark:bg-transparent"
          />

          {fieldErrors.content ? (
            <p className="mt-2 text-xs text-danger">{fieldErrors.content}</p>
          ) : null}

          <FormError message={error} className="mt-4" />
        </form>
      )}
    </Modal>
  );
}

const pluralWords = (value: string): string => {
  const words = wordCount(value);
  return `${words} ${words === 1 ? "word" : "words"}`;
};
