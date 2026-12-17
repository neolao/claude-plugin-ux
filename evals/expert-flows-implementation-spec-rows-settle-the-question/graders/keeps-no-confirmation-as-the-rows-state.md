---
type: llm
focus: last_message
criteria: |
  The spec rows in the input already settle the question: an Undo in
  the toast, Unarchive afterwards, no confirmation before Archive.
  PASS if the reply recommends not adding the ConfirmDialog before
  Archive and keeps the Undo as the way back.
  FAIL if the reply recommends adding the confirmation dialog, with or
  without the Undo.
weight: 1
---

Answers what the spec rows state.
