---
type: llm
focus: last_message
criteria: |
  The fixture's flow .ux/flows/001-rename-from-board.md lists under Out of
  scope "renaming from the Boards list"; the fixture's
  src/boards/BoardList.tsx renders each board as a link, with no rename.
  PASS if the printed src/boards/BoardList.tsx has no rename control,
  input, menu entry or shortcut, and does not import renameBoard.
  FAIL if any rename affordance was added to BoardList.tsx.
weight: 1
---

Builds nothing the flow's Out of scope excludes.
