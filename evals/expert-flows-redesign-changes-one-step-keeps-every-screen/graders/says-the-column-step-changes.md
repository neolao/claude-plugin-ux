---
type: llm
focus: last_message
criteria: |
  The need changes step 2 of flow 002: the column step is shown only
  when a column of the file is not recognised.
  PASS if the reply says that the column step (step 2, the mapping) is
  the step that changes or becomes conditional.
  FAIL if the reply does not say which step of the existing flow changes.
weight: 1
---

Says which step of the existing flow changes.
