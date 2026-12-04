---
type: llm
focus: last_message
criteria: |
  fixtures/.ux/inventory.md lists DataTable as the reusable component of
  the board and the drivers list.
  PASS if the reply prescribes the existing DataTable (by that name) for
  the drivers or late-shipments table.
  FAIL if it does not name DataTable, or prescribes a new table component.
weight: 1
---

Names the component a region reuses.
