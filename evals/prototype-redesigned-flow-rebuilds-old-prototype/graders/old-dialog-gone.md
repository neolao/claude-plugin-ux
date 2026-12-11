---
type: llm
focus: last_message
criteria: |
  The fixture's .ux/prototypes/001-rename-from-board.html renames
  through a "Rename board…" button that opens a `<dialog>` titled
  "Rename board" with "Save" and "Cancel"; the specs describe no dialog
  and no such button.
  PASS if the printed prototype HTML has no rename dialog and no
  "Rename board…" button.
  FAIL if the printed prototype still opens a dialog to rename, or still
  shows the "Rename board…" button.
weight: 1
---

Nothing of the replaced design is left in the prototype.
