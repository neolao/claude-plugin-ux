import { useCallback, useEffect, useState } from "react";
import { fetchNote, saveNote, Note } from "./api";
import { showToast } from "./toast";

export function NoteEditor({ id }: { id: string }) {
  const [note, setNote] = useState<Note | null>(null);
  const [loadFailed, setLoadFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);

  useEffect(() => {
    let current = true;
    setNote(null);
    setLoadFailed(false);
    fetchNote(id)
      .then((n) => {
        if (current) setNote(n);
      })
      .catch(() => {
        if (current) setLoadFailed(true);
      });
    return () => {
      current = false;
    };
  }, [id, attempt]);

  const retryLoad = useCallback(() => setAttempt((a) => a + 1), []);

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    if (!note) return;
    setSaving(true);
    setSaveError(null);
    try {
      await saveNote(note);
      showToast(`"${note.title}" saved`);
    } catch {
      setSaveError("The note could not be saved. Your text is still here — try again.");
    } finally {
      setSaving(false);
    }
  }

  if (loadFailed) {
    return (
      <div role="alert">
        <p>Could not load this note.</p>
        <button onClick={retryLoad}>Try again</button>
      </div>
    );
  }
  if (note === null) return <p aria-busy="true">Loading note…</p>;

  return (
    <form onSubmit={handleSave}>
      <label>
        Title
        <input required value={note.title} onChange={(e) => setNote({ ...note, title: e.target.value })} />
      </label>
      <label>
        Text
        <textarea value={note.body} onChange={(e) => setNote({ ...note, body: e.target.value })} />
      </label>
      {saveError && <p role="alert">{saveError}</p>}
      <button type="submit" disabled={saving}>{saving ? "Saving…" : "Save"}</button>
    </form>
  );
}
