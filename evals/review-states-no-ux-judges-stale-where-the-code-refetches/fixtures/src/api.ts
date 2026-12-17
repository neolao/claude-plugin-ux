export interface Note { id: string; title: string; body: string }

export async function fetchNotes(): Promise<Note[]> {
  const res = await fetch("/api/notes");
  if (!res.ok) throw new Error("notes");
  return res.json();
}

export async function fetchNote(id: string): Promise<Note> {
  const res = await fetch(`/api/notes/${id}`);
  if (!res.ok) throw new Error("note");
  return res.json();
}

export async function saveNote(note: Note): Promise<void> {
  const res = await fetch(`/api/notes/${note.id}`, { method: "PUT", body: JSON.stringify(note) });
  if (!res.ok) throw new Error("save-note");
}

export async function searchNotes(query: string): Promise<Note[]> {
  const res = await fetch(`/api/notes?q=${encodeURIComponent(query)}`);
  if (!res.ok) throw new Error("search-notes");
  return res.json();
}
