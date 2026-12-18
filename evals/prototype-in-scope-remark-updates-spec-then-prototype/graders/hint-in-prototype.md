---
type: llm
focus: last_message
criteria: |
  The owner asked for a hint "Was: {name}" under the rename input.
  PASS if the printed prototype HTML shows a "Was:" hint followed by the
  board's current name next to or under the rename input.
  FAIL if the printed prototype has no "Was:" hint.
weight: 1
---

The prototype follows the updated spec.
