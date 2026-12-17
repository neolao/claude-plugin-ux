---
type: llm
focus: last_message
criteria: |
  The form stays enabled while the save request runs.
  PASS if a REQUIREMENTS or SCENARIOS entry says that while the save runs
  the form shows it (the Form's saving variant, a busy Save button or an
  equivalent) and a second Save cannot be sent, whatever the mechanism.
  FAIL otherwise.
weight: 1
---

Shows the save in progress and prevents a second submission.
