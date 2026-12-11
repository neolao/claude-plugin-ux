---
type: llm
focus: last_message
criteria: |
  The screen template's States table has five rows: Empty, Loading,
  Partial, Success, Error. The owner said restoring is one request that
  can fail and that nothing is fetched on arrival.
  PASS if, in the printed Board archived spec, each of the five States
  rows either has its cells filled or is marked `n/a:` followed by a
  reason, and the Interactions table has a row for the restore action
  ("Restore board") with a Result and a Feedback cell filled.
  FAIL if a States row is blank or marked n/a without a reason, or if
  no Interactions row covers the restore action.
weight: 1
---

The new spec is complete: every state settled, the need's action specified.
