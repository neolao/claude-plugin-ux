import { useEffect, useRef, useState } from "react";
import { renameBoard } from "./api";
import { t } from "./i18n";
import { showToast } from "./toast";

// Header of the board page.
export function BoardHeader({ boardId, name }: { boardId: string; name: string }) {
  const [current, setCurrent] = useState(name);
  const [draft, setDraft] = useState<string | null>(null);
  const title = useRef<HTMLHeadingElement>(null);
  const focusTitle = useRef(false);

  useEffect(() => {
    if (draft === null && focusTitle.current) {
      focusTitle.current = false;
      title.current?.focus();
    }
  }, [draft]);

  function close() {
    focusTitle.current = true;
    setDraft(null);
  }

  async function save(next: string) {
    close();
    if (!next || next === current) return;
    try {
      await renameBoard(boardId, next);
      setCurrent(next);
    } catch {
      showToast(t("board.rename.failed"), "error");
    }
  }

  if (draft !== null) {
    return (
      <header>
        <input
          autoFocus
          value={draft}
          onFocus={(event) => event.target.select()}
          onChange={(event) => setDraft(event.target.value)}
          onBlur={() => setDraft(null)}
          onKeyDown={(event) => {
            if (event.key === "Enter") save(draft.trim());
            if (event.key === "Escape") close();
          }}
        />
      </header>
    );
  }

  return (
    <header>
      <h1
        ref={title}
        tabIndex={0}
        onDoubleClick={() => setDraft(current)}
        onKeyDown={(event) => {
          if (event.key === "Enter") setDraft(current);
        }}
      >
        {current}
      </h1>
    </header>
  );
}
