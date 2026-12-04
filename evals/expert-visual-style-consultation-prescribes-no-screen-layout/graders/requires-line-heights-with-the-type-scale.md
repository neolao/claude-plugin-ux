---
type: llm
focus: last_message
criteria: |
  The direction gives type sizes (12 / 13 / 16 / 20) and says line-heights
  are not decided.
  PASS if the reply requires a line-height for each step of the type
  scale (as values or as a rule per step).
  FAIL if line-heights are not required.
weight: 1
---

Prescribes the type scale with its line-heights.
