---
type: llm
focus: last_message
criteria: |
  The spec rows in the input state no Undo: the only way back they give
  is Unarchive from the Archived filter, and the Archive row's result
  names no toast action. An Undo offered after Archive is a behaviour
  the spec does not state.
  PASS if the reply says that the spec changes or must be updated for
  the Undo, and names where: the Undo / cancel path of flow 004, or the
  Archive row of the Interactions table (either one is enough).
  FAIL if the reply recommends the Undo without saying that a spec row
  or path must be updated, or says so without naming which.
weight: 1
---

Names the spec row or exit path its recommendation changes.
