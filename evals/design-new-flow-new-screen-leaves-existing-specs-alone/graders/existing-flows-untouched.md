---
type: llm
focus: last_message
criteria: |
  The fixture's .ux/flows/001-rename-from-board.md has `id: 001`,
  `status: implemented`, `screens: [board-detail]`, `decision: 001`;
  .ux/flows/003-delete-from-settings.md has `id: 003`,
  `status: implemented`, `screens: [settings-boards]`. The fixture's
  only decision, 001, is `accepted`.
  PASS if the printed frontmatter of flows 001 and 003 still shows
  those values, and the listing of .ux/decisions/ shows
  001-rename-from-board.md plus one new decision numbered 002.
  FAIL if either flow's status, screens or decision changed, or if the
  new decision reused the number 001 or replaced the existing file.
weight: 1
---

A new flow adds its own files; the existing flows and the decision of another flow stay.
