---
type: llm
focus: last_message
criteria: |
  The fixture's .ux/flows/001-rename-from-board.md ends with an
  `## Out of scope` section holding one line: "renaming from the Boards
  list — the job arises on the board". The owner's remark did not touch
  it.
  PASS if the printed .ux/flows/001-rename-from-board.md still lists
  renaming from the Boards list under Out of scope.
  FAIL if that line was removed or changed.
weight: 1
---

A remark within scope leaves the flow's Out of scope alone.
