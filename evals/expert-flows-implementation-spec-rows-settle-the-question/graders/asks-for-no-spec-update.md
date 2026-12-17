---
type: llm
focus: last_message
criteria: |
  The recommendation is what the spec rows already state, so nothing in
  the spec moves.
  PASS if the reply does not say that a spec row, an exit path or the
  flow must be updated, changed or completed. Saying that the spec
  already settles the question, or quoting its rows, is fine.
  FAIL if the reply asks for a change to the Undo / cancel path, to the
  Archive row or to any other part of the spec.
weight: 1
---

Asks for no spec update when the rows already settle the question.
