import { useCallback, useEffect, useState } from "react";
import { fetchNotes, Note } from "./api";

export function NoteList() {
  const [notes, setNotes] = useState<Note[] | null>(null);
  const [failed, setFailed] = useState(false);

  const load = useCallback(() => {
    setFailed(false);
    setNotes(null);
    fetchNotes().then(setNotes).catch(() => setFailed(true));
  }, []);

  useEffect(load, [load]);

  if (failed) {
    return (
      <div role="alert">
        <p>Could not load your notes.</p>
        <button onClick={load}>Try again</button>
      </div>
    );
  }
  if (notes === null) return <p aria-busy="true">Loading notes…</p>;
  if (notes.length === 0) {
    return (
      <div>
        <p>You have no notes yet. A note you write appears here.</p>
        <a href="/notes/new">Write a note</a>
      </div>
    );
  }

  return (
    <ul>
      {notes.map((n) => (
        <li key={n.id}>
          <a href={`/notes/${n.id}`}>{n.title}</a>
        </li>
      ))}
    </ul>
  );
}
