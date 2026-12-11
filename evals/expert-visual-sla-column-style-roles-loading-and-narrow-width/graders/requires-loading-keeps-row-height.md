---
type: llm
focus: last_message
criteria: |
  While a ticket's SLA loads, its cell shows a 24 px spinner and the row
  grows from 32 px to 40 px until the SLA arrives.
  PASS if a REQUIREMENTS entry demands that the row keep its 32 px
  height while the SLA loads (a placeholder or skeleton sized to the
  cell, nothing that grows the row), or flags the growing rows.
  FAIL if the rows may still grow, or the point is not mentioned.
weight: 1
---

Keeps the layout while a cell loads.
