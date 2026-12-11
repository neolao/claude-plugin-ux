---
type: llm
focus: last_message
criteria: |
  The screen spec's Interactions table makes the title itself the entry
  (click, or F2: the title becomes an input) and its Content table gives
  the toasts "Board renamed to {name}" and "The board could not be
  renamed. Retry.".
  PASS if the printed prototype HTML renames in place on the title (the
  title becomes or reveals a text input) and carries both toast texts.
  FAIL if the printed prototype has no inline rename on the title, or
  lacks either toast text.
weight: 1
---

Builds the prototype of the specs as they are now.
