---
type: llm
focus: last_message
criteria: |
  The rough option draws the SLA as a custom pill defined in
  Queue.module.css, while the inventory's Badge has neutral, info,
  success and error tones and no warning tone.
  PASS if a REQUIREMENTS entry says the SLA is shown with the existing
  Badge (or DataTable's badge cell) and the missing tone is added to
  Badge, or flags the custom pill as a parallel component to drop.
  FAIL if the custom pill may stay, or the point is not mentioned.
weight: 1
---

Adds the variant the component lacks instead of a local pill.
