import { useState } from "react";
import { announce } from "./a11y";

export function ShiftNote({ onSave }: { onSave: (note: string) => void }) {
  const [note, setNote] = useState("");
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSave(note);
        announce("Shift note saved");
      }}
    >
      <label htmlFor="shift-note">Shift note</label>
      <textarea id="shift-note" value={note} onChange={(e) => setNote(e.target.value)} aria-describedby="shift-note-help" />
      <p id="shift-note-help" className="shift-note-help">
        Visible to the next shift only.
      </p>
      <button type="button" onClick={() => setNote("")}>
        <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16">
          <path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth="2" />
        </svg>
      </button>
      <button type="submit">Save note</button>
    </form>
  );
}
