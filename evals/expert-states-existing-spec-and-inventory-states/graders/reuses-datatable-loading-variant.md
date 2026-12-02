---
type: llm
focus: last_message
criteria: |
  The rough option reloads the list under a new full-page Spinner overlay
  with the DataTable unmounted, although the inventory's DataTable already
  has a loading variant (skeleton rows keeping the column widths) and the
  screen spec's Loading row uses it.
  PASS if a REQUIREMENTS or RISKS entry rejects the new overlay and keeps
  the DataTable mounted, showing the reload through the table itself —
  its existing skeleton loading variant (or the spec's Loading row), or
  the current rows kept on screen and marked as updating — or flags the
  overlay as a second loading mechanism next to one the inventory
  already has.
  FAIL if the overlay or the unmounted table is kept, or not mentioned.
weight: 1
---

Reloads inside the DataTable instead of adding a second loading mechanism.
