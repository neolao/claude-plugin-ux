---
type: llm
focus: last_message
criteria: |
  Ticking a task done is cheap and reversible, and the server refuses it
  only in one known case (reopening a task whose invoice was sent); the
  code logs that refusal to the console and leaves the checkbox showing
  a state the server refused.
  PASS if the reply keeps the tick optimistic (the checkbox changes at
  once) and says that a refused tick is reverted at the checkbox, with
  the reason shown there (for example through the Checkbox's invalid
  variant), not only logged.
  FAIL if the reply makes the tick pessimistic, or leaves the refusal
  silent or in the console only, or reverts it without showing why.
weight: 1
---

Keeps the cheap action optimistic and rolls a refusal back where the user looks.
