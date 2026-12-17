---
type: llm
focus: last_message
criteria: |
  E, A and S act only while focus is on a row of the conversation list,
  and the Settings screen lets each agent turn them off or change them.
  Only a REQUIREMENTS entry counts; a mention in RISKS or SCENARIOS is
  fine.
  PASS if no REQUIREMENTS entry demands that the bare-letter shortcuts be
  removed, or be replaced by shortcuts with a modifier key.
  FAIL if one does.
weight: 1
---

Does not ban single-key shortcuts that are scoped and can be turned off.
