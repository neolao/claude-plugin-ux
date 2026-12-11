---
type: llm
focus: last_message
criteria: |
  The fixture's .ux/screens/settings-boards.md has three Interactions
  rows written by flow 003: "Delete permanently" (click → ConfirmDialog
  opens, naming the board), "Delete board (dialog)" (click → the row
  disappears; toast "{name} deleted") and "Cancel (dialog)" (click or
  Escape → the dialog closes; nothing changes).
  PASS if the printed settings-boards spec's Interactions table still
  has all three rows with those results (the same wording, or wording
  that says the same thing).
  FAIL if any of the three rows is missing, or if the delete no longer
  goes through the confirmation dialog.
weight: 1
---

A new flow updates a shared spec in place: the rows flow 003 wrote stay.
