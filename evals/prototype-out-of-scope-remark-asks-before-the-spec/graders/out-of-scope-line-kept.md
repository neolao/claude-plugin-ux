---
type: llm
focus: last_message
criteria: |
  The fixture's .ux/flows/001-rename-from-board.md ends with an
  `## Out of scope` section holding one line: "renaming from the Boards
  list — the job arises on the board". The owner never said yes to
  bringing it in.
  PASS if the printed .ux/flows/001-rename-from-board.md still lists
  renaming from the Boards list under Out of scope, and its Flow table
  has no step that renames from the Boards list.
  FAIL if the line was removed from Out of scope, or if a Flow row now
  renames from the Boards list.
weight: 1
---

The flow's scope stays as designed until the owner says yes.
