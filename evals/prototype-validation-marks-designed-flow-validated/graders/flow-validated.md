---
type: llm
focus: last_message
criteria: |
  The fixture's .ux/flows/002-undo-archive.md has `status: designed`
  and one screen, board-archived; the owner said the prototype is right.
  PASS if the printed .ux/flows/002-undo-archive.md has
  `status: validated`.
  FAIL if its status is still `designed`, or `implemented`, or anything
  else.
weight: 1
---

The flow is validated once its only screen is.
