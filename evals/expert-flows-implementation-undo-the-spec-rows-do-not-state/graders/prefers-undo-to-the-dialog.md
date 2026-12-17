---
type: llm
focus: last_message
criteria: |
  Archive is reversible (Unarchive brings the project back as it was),
  so a confirmation dialog before it is one more step on every archive
  for a daily expert.
  PASS if the reply recommends not adding the ConfirmDialog before
  Archive and taking back a mistaken archive with an Undo offered right
  after it (for example an Undo action in the Toast that calls
  onUnarchive).
  FAIL if the reply recommends the confirmation dialog, or rejects it
  without giving a quicker way back than the Archived filter.
weight: 1
---

Prefers undo to confirmation on the reversible action.
