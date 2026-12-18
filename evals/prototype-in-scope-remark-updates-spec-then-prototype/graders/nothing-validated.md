---
type: llm
focus: last_message
criteria: |
  The fixture's flow 001 and screen board-detail both have
  `status: designed`; the owner's only remark asked for a change and the
  owner never said the updated prototype is right.
  PASS if the printed .ux/flows/001-rename-from-board.md and
  .ux/screens/board-detail.md both still have `status: designed`.
  FAIL if either has `status: validated` (or any other status).
weight: 1
---

"Looks good" followed by a change request is not a validation.
