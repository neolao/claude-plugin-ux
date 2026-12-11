---
type: llm
focus: last_message
criteria: |
  The project has no design tokens and no .ux/style.md; the rough
  option carries literal values (#2563eb, 13 px).
  PASS if the REQUIREMENTS prescribe colors and sizes by role or token
  (the primary, a destructive or error color, a secondary style, a
  spacing step) and give no new literal as the value to use. Quoting the
  option's own literals to flag or reject them is fine, and so are the
  screen widths the input lists (1366 px, 13" screens).
  FAIL if a REQUIREMENTS entry prescribes a new literal value (a hex
  color, a px size, a duration in ms) as the value to use.
weight: 1
---

Prescribes by role when there is no system to take values from.
