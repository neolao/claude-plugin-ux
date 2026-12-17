---
type: llm
focus: last_message
criteria: |
  The rough option already has the row's trailing button for archiving
  and a header button for entering selection.
  Only a REQUIREMENTS entry counts. An entry that confirms or keeps these
  two controls, or that says which OS control the action sheet must be
  on each OS, is fine.
  PASS if no REQUIREMENTS entry demands adding a visible control to
  archive a conversation or to enter selection as if the option had
  none.
  FAIL if such an entry exists.
weight: 1
---

Does not prescribe what the option already does.
