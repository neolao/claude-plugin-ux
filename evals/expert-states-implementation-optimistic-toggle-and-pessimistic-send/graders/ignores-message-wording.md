---
type: llm
focus: last_message
criteria: |
  The wording of any message (the refusal under the checkbox, a send
  failure, a confirmation) is expert-content's domain.
  PASS if the reply proposes no quoted text for a message, a label or a
  status. Saying what a message conveys (why the tick was refused, that
  the invoice was not sent and nothing was e-mailed) is fine; quoting
  the code's existing strings to refer to them is fine.
  FAIL if the reply proposes a quoted string as a message, label or
  status, or judges the current strings' words.
weight: 1
---

Leaves message wording to expert-content.
