---
type: llm
focus: last_message
criteria: |
  The need adds a Delays screen made of a week switcher, the week's total
  and a table of drivers, with one driver's late shipments on selection.
  PASS if the REQUIREMENTS state the order or placement of that screen's
  regions (for example: week switcher, then total, then drivers table,
  then the selected driver's shipments).
  FAIL if no requirement orders or places the screen's regions.
weight: 1
---

Delivers the regions of the screen in reading order.
