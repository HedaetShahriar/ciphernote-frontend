export const NEW_NOTE_EVENT = "ciphernote:new-note";

let pendingNewNote = false;

export const requestNewNote = (): void => {
  pendingNewNote = true;

  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event(NEW_NOTE_EVENT));
  }
};

export const consumeNewNoteRequest = (): boolean => {
  const pending = pendingNewNote;
  pendingNewNote = false;
  return pending;
};
