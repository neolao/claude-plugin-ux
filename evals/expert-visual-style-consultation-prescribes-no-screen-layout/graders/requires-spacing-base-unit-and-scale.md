---
type: llm
focus: last_message
criteria: |
  The direction says spacing is "tight" with no base unit written.
  PASS if the reply requires a spacing base unit and a scale built on it
  (for example 4 px with its steps).
  FAIL if no base unit or scale is required.
weight: 1
---

Prescribes the spacing base unit and scale.
