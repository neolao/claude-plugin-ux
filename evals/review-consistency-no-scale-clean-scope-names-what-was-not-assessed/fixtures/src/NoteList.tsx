import { showToast } from "./toast";
import { t } from "./i18n";
import { deleteNote, restoreNote } from "./notes";
import "./NoteList.css";

// Rendered by App.tsx as the main column.
export function NoteList({ notes }: { notes: { id: string; title: string }[] }) {
  async function handleDelete(id: string) {
    await deleteNote(id);
    showToast(t("note.deleted"), () => restoreNote(id));
  }

  return (
    <ul className="note-list">
      {notes.map((n) => (
        <li key={n.id} className="note-row">
          <span>{n.title}</span>
          <button type="button" className="note-delete" onClick={() => handleDelete(n.id)}>
            {t("note.delete")}
          </button>
        </li>
      ))}
    </ul>
  );
}
