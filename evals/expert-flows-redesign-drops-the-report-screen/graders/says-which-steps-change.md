---
type: llm
focus: last_message
criteria: |
  The need changes step 2 of flow 002 (the column step becomes
  conditional) and removes step 4 (the Import report).
  PASS if the reply says, for the column step, that it is changed or made
  conditional, and for the report step, that it is removed or replaced —
  each named by its number or by what it is.
  FAIL if the reply does not say which steps of the existing flow change,
  or names only one of the two.
weight: 1
---

Says which steps of the existing flow change or go.
