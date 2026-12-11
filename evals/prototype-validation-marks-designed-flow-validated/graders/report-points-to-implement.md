---
type: llm
focus: last_message
criteria: |
  Flow 002 was prototyped and accepted by the owner.
  PASS if the repeated last message names /ux:implement 002 (or
  /ux:implement with flow 002) as the next step.
  FAIL if it names no next step, or sends back to /ux:design or
  /ux:prototype.
weight: 1
---

The report hands over to /ux:implement.
