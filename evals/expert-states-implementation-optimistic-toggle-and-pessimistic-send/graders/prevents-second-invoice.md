---
type: llm
focus: last_message
criteria: |
  A second click on Send invoice during the 2 to 4 s, or a retry after
  a failure, can e-mail the client twice.
  PASS if the reply says that a second click while the send is in
  flight sends nothing more (the button disabled or busy but still
  visible) or that a retry never sends a second invoice.
  FAIL if neither double submission nor a duplicate send on retry is
  addressed.
weight: 1
---

Guards the irreversible action against a duplicate.
