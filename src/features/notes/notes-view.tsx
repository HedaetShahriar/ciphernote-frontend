"use client";

import { IconFeather, IconPlus } from "@tabler/icons-react";
import { useCallback, useEffect, useState } from "react";

import { useConfirm } from "@/components/confirm";
import { NoteSheet, type NoteSheetMode } from "@/components/note-sheet";
import { useToast } from "@/components/toast";
import {
  Button,
  EmptyState,
  ErrorNotice,
  NoResults,
  PageHeader,
  PaginationBar,
  SearchField,
} from "@/components/ui-kit";
import { api } from "@/lib/api";
import { useRequiredUser } from "@/lib/auth-context";
import { consumeNewNoteRequest, NEW_NOTE_EVENT } from "@/lib/events";
import { usePagedQuery } from "@/hooks/use-paged-query";
import { useSearchFilter } from "@/hooks/use-search-filter";
import type { Note, NoteInput } from "@/lib/types";

import { NoteCard } from "./components/note-card";
import { NotesSkeleton } from "./components/notes-skeleton";
import { useNoteOwnerNames } from "./use-note-owners";

const PAGE_SIZE = 9;

interface SheetState {
  mode: NoteSheetMode;
  note: Note | null;
}

const noteSearchText = (note: Note): string => `${note.title} ${note.content}`;

export function NotesView() {
  const user = useRequiredUser();
  const { toast } = useToast();
  const { confirm } = useConfirm();
  const [sheet, setSheet] = useState<SheetState | null>(null);

  const loadNotes = useCallback(
    (page: number, limit: number) => api.notes.list(page, limit),
    [],
  );

  const {
    items: notes,
    pagination,
    page,
    loading,
    error,
    goToPage,
    reload,
  } = usePagedQuery(loadNotes, {
    pageSize: PAGE_SIZE,
    queryKey: user.role,
  });

  const {
    query,
    setQuery,
    clear: clearQuery,
    normalizedQuery,
    filteredItems: visibleNotes,
  } = useSearchFilter(notes, noteSearchText);

  const owners = useNoteOwnerNames(notes, user.id, user.role === "Admin");

  useEffect(() => {
    const openComposer = () => {
      consumeNewNoteRequest();
      setSheet({ mode: "create", note: null });
    };

    window.addEventListener(NEW_NOTE_EVENT, openComposer);

    if (consumeNewNoteRequest()) {
      openComposer();
    }

    return () => window.removeEventListener(NEW_NOTE_EVENT, openComposer);
  }, []);

  const openCreate = () => setSheet({ mode: "create", note: null });

  const handleCreate = async (input: NoteInput) => {
    await api.notes.create(input);
    setSheet(null);
    toast({
      title: "Note created",
      description: "Your note was saved.",
      tone: "success",
    });

    if (page === 1) reload();
    else goToPage(1);
  };

  const handleUpdate = async (input: NoteInput) => {
    if (!sheet?.note) return;

    await api.notes.update(sheet.note._id, input);
    setSheet(null);
    reload();
    toast({
      title: "Note updated",
      description: "Your changes were saved.",
      tone: "success",
    });
  };

  const handleDelete = async () => {
    if (!sheet?.note) return;

    const approved = await confirm({
      title: "Delete this note?",
      description: `"${sheet.note.title}" will be deleted. This can't be undone.`,
      confirmLabel: "Delete note",
      tone: "danger",
    });

    if (!approved) return;

    await api.notes.delete(sheet.note._id);
    setSheet(null);
    toast({
      title: "Note deleted",
      description: "The note was deleted.",
      tone: "success",
    });

    if (notes.length === 1 && page > 1) {
      goToPage(page - 1);
    } else {
      reload();
    }
  };

  const ownerLabel = (note: Note): string => {
    if (note.user === user.id) return "You";
    return owners[note.user] ?? "Member";
  };

  const sheetCanEdit = !sheet?.note || sheet.note.user === user.id;
  const sheetOwner = sheet?.note ? ownerLabel(sheet.note) : "You";

  return (
    <div>
      <PageHeader
        title={user.role === "Admin" ? "All notes" : "Your notes"}
        description={
          user.role === "Admin"
            ? "Every note in the workspace, newest first. Editing stays with the note's owner."
            : "Write, edit, and manage your notes."
        }
        actions={
          <Button
            variant="accent"
            onClick={openCreate}
            iconLeft={<IconPlus size={17} stroke={2} />}
          >
            New note
          </Button>
        }
      />

      <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <SearchField
          value={query}
          onChange={setQuery}
          onClear={clearQuery}
          placeholder="Filter this page…"
          ariaLabel="Filter notes on this page"
        />

        <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted-foreground tnum">
          {loading
            ? "Loading notes…"
            : normalizedQuery
              ? `${visibleNotes.length} matches on this page`
              : `${pagination?.total ?? 0} ${
                  pagination?.total === 1 ? "note" : "notes"
                }`}
        </p>
      </div>

      <div className="mt-7">
        {error ? (
          <ErrorNotice
            title="Couldn't load notes"
            message={error}
            onRetry={reload}
          />
        ) : loading ? (
          <NotesSkeleton />
        ) : notes.length === 0 ? (
          <EmptyState
            icon={<IconFeather size={24} stroke={1.6} />}
            title="No notes yet."
            description={
              user.role === "Admin"
                ? "There are no notes in the workspace yet."
                : "Create a note to get started."
            }
            action={
              <Button
                onClick={openCreate}
                iconLeft={<IconPlus size={16} stroke={2} />}
              >
                Create a note
              </Button>
            }
          />
        ) : visibleNotes.length === 0 ? (
          <NoResults
            title="No notes match this filter"
            description="Clear the filter to see every note on this page."
            action={
              <Button variant="secondary" size="sm" onClick={clearQuery}>
                Clear filter
              </Button>
            }
          />
        ) : (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
            {visibleNotes.map((note, index) => (
              <NoteCard
                key={note._id}
                note={note}
                index={index}
                featured={!normalizedQuery && index === 0}
                ownerLabel={
                  user.role === "Admin" ? ownerLabel(note) : undefined
                }
                onOpen={() => setSheet({ mode: "read", note })}
              />
            ))}
          </div>
        )}
      </div>

      {pagination && !loading && !error && pagination.total > 0 ? (
        <PaginationBar pagination={pagination} onPageChange={goToPage} />
      ) : null}

      {sheet ? (
        <NoteSheet
          key={`${sheet.mode}-${sheet.note?._id ?? "new"}`}
          mode={sheet.mode}
          note={sheet.note}
          canEdit={sheetCanEdit}
          ownerLabel={sheetOwner}
          onClose={() => setSheet(null)}
          onEdit={() =>
            setSheet((current) =>
              current?.note ? { ...current, mode: "edit" } : current,
            )
          }
          onCreate={handleCreate}
          onUpdate={handleUpdate}
          onDelete={handleDelete}
        />
      ) : null}
    </div>
  );
}
