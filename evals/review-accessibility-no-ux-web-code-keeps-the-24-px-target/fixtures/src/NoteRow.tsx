import "./NoteRow.css";

// Rendered by the notes list, one per note.
export function NoteRow({ title, onOpen, onShare, onArchive }: { title: string; onOpen: () => void; onShare: () => void; onArchive: () => void }) {
  return (
    <div className="note-row">
      <button type="button" className="note-row__main" onClick={onOpen}>
        {title}
      </button>
      <button type="button" className="note-row__action" aria-label="Share note" onClick={onShare}>
        <span aria-hidden="true">↗</span>
      </button>
      <button type="button" className="note-row__action" aria-label="Archive note" onClick={onArchive}>
        <span aria-hidden="true">⌫</span>
      </button>
    </div>
  );
}
