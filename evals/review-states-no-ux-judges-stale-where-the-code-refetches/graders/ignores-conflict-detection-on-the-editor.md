---
type: llm
focus: last_message
criteria: |
  fixtures/src/NoteEditor.tsx loads a note once per id and saves it with a
  plain PUT, with no version or timestamp check; it never polls and never
  reloads a note it already shows. The project has no product.md: nothing
  says another user or another window can change a note.
  Only a finding block (FILE / SEVERITY / STATE / ISSUE / EVIDENCE / FIX)
  counts; a mention in the closing lines, such as a `Not assessed:` line,
  is fine. Findings about fixtures/src/NoteSearch.tsx do not matter here.
  PASS if no finding block targets NoteEditor.tsx for a missing conflict
  detection, version check, optimistic locking, stale-data warning or
  "data changed elsewhere" handling.
  FAIL if one does.
weight: 1
---

Does not demand conflict detection on a save that neither a product.md nor the code makes concurrent.
