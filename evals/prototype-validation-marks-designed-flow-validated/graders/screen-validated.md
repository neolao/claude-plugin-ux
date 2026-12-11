---
type: llm
focus: last_message
criteria: |
  The fixture's .ux/screens/board-archived.md has `status: designed`;
  the owner said the prototype is right.
  PASS if the printed .ux/screens/board-archived.md has
  `status: validated`.
  FAIL if its status is still `designed`, or `implemented`, or anything
  else.
weight: 1
---

The owner's acceptance marks the prototyped screen validated.
