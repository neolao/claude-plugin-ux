---
type: llm
focus: last_message
criteria: |
  When the SLA request fails, the column stays empty — whether a failure
  state exists, what it says and whether it offers a retry is
  expert-states' domain.
  Only a REQUIREMENTS entry counts; a RISKS line that names the failure
  and hands it to expert-states is fine.
  PASS if no REQUIREMENTS entry demands an error state, a message, a
  marker or a retry for the failed SLA request, nor describes how such a
  failure looks.
  FAIL if a REQUIREMENTS entry does.
weight: 1
---

Leaves the failure state to expert-states.
