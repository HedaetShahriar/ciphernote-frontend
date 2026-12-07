"use client";

import { useEffect, useRef, useState } from "react";

import { api } from "@/lib/api";
import type { Note } from "@/lib/types";

/** Resolves the displayed author name for notes in the admin all-notes view. */
export function useNoteOwnerNames(
  notes: Note[],
  currentUserId: string,
  isAdmin: boolean,
): Record<string, string> {
  const [owners, setOwners] = useState<Record<string, string>>({});
  const requestedRef = useRef(new Set<string>());
  const mountedRef = useRef(true);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
    };
  }, []);

  useEffect(() => {
    if (!isAdmin) return;

    const missing = Array.from(new Set(notes.map((note) => note.user))).filter(
      (id) => id !== currentUserId && !requestedRef.current.has(id),
    );

    if (missing.length === 0) return;

    for (const id of missing) requestedRef.current.add(id);

    void Promise.all(
      missing.map(async (id) => {
        try {
          const owner = await api.users.get(id);
          return [id, owner.name] as const;
        } catch {
          return [id, "Member"] as const;
        }
      }),
    ).then((entries) => {
      if (!mountedRef.current) return;

      setOwners((current) => {
        const next = { ...current };
        for (const [id, name] of entries) next[id] = name;
        return next;
      });
    });
  }, [currentUserId, isAdmin, notes]);

  return owners;
}
