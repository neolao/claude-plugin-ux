---
type: llm
focus: last_message
criteria: |
  After every tick the code shows a Toast, although the checkbox the
  designer just clicked already shows the result.
  PASS if the reply says the Toast after a tick is unnecessary because
  the checkbox (or the row) is its own confirmation, or keeps a
  confirmation only for a result the designer cannot see in the row.
  FAIL if the reply keeps or requires a Toast after every tick, or does
  not mention it.
weight: 1
---

Success shown where the user looks needs no toast on top.
