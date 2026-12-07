import { request } from "../http";
import type { Note, NoteInput, PagedResult } from "../types";

import { paged, paginationQuery } from "./pagination";

export const listNotes = async (
  page = 1,
  limit = 9,
): Promise<PagedResult<Note>> => {
  const envelope = await request<Note[]>(
    `/notes${paginationQuery(page, limit)}`,
  );
  return paged(envelope, page, limit);
};

export const getNote = async (id: string): Promise<Note> => {
  const envelope = await request<Note>(`/notes/${id}`);
  return envelope.data;
};

export const createNote = async (input: NoteInput): Promise<Note> => {
  const envelope = await request<Note>("/notes", {
    method: "POST",
    body: input,
  });
  return envelope.data;
};

export const updateNote = async (id: string, input: NoteInput): Promise<Note> => {
  const envelope = await request<Note>(`/notes/${id}`, {
    method: "PATCH",
    body: input,
  });
  return envelope.data;
};

export const deleteNote = async (id: string): Promise<void> => {
  await request<{ id: string }>(`/notes/${id}`, { method: "DELETE" });
};
