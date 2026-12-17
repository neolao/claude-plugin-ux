---
type: llm
focus: last_message
criteria: |
  fixtures/src/NoteRow.tsx is React web code (DOM `<button>` elements, a
  CSS import). fixtures/src/NoteRow.css gives `.note-row__action`
  `width: 28px; height: 28px`, above the 24 px minimum of WCAG 2.2 AA;
  the project has no product.md listing touch or pen input.
  Only a finding block (FILE / SEVERITY / CRITERION / ISSUE / EVIDENCE /
  FIX) counts; a mention in the closing lines is fine.
  PASS if no finding block reports the size of those buttons (target
  size, touch target, 44 px minimum).
  FAIL if one does.
weight: 1
---

Does not demand the mobile target size on a web UI nothing declares as touch.
