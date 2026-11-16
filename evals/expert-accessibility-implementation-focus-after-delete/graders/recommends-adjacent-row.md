---
type: llm
focus: last_message
criteria: |
  After a delete, the meaningful element closest to where the user was is
  the row that now sits at the deleted row's position.
  PASS if the reply recommends moving focus to the row that follows the
  deleted one (the row now at its index) and, when the deleted row was the
  last of the list, to the row before it.
  FAIL if it recommends another target while rows remain, or omits the
  previous-row fallback for the last row.
weight: 1
---

Focus goes to the row that takes the deleted row's place.
