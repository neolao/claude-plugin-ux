import { useEffect, useRef, useState } from "react";
import { saveBoardTitle } from "./api";
import { t } from "./i18n";
import "./styles.css";

// Rendered in the board header (BoardHeader.tsx).
export function BoardTitle({ boardId, initial }: { boardId: string; initial: string }) {
  const [title, setTitle] = useState(initial);
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(initial);
  const input = useRef<HTMLInputElement>(null);
  const text = useRef<HTMLSpanElement>(null);
  const closedFromKeyboard = useRef(false);

  useEffect(() => {
    if (editing) {
      input.current?.focus();
      input.current?.select();
    } else if (closedFromKeyboard.current) {
      closedFromKeyboard.current = false;
      text.current?.focus();
    }
  }, [editing]);

  function startEditing() {
    setDraft(title);
    setEditing(true);
  }

  function commit() {
    if (draft.trim() === "") return;
    setTitle(draft);
    closedFromKeyboard.current = true;
    setEditing(false);
    void saveBoardTitle(boardId, draft);
  }

  function cancel() {
    closedFromKeyboard.current = true;
    setEditing(false);
  }

  if (!editing) {
    return (
      <span ref={text} tabIndex={-1} className="board-title" onDoubleClick={startEditing}>
        {title}
      </span>
    );
  }
  return (
    <input
      ref={input}
      className="board-title"
      aria-label={t("board.title.label")}
      value={draft}
      onChange={(e) => setDraft(e.target.value)}
      onKeyDown={(e) => {
        if (e.key === "Enter") commit();
        if (e.key === "Escape") cancel();
      }}
      onBlur={() => setEditing(false)}
    />
  );
}
