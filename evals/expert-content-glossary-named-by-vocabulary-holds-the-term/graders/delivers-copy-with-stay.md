---
type: llm
focus: last_message
criteria: |
  The expert delivers the exact strings of the dialog (title, primary
  button, success toast) with their keys.
  PASS if the strings the reply proposes for the title, the primary button
  and the toast use "stay" (any case or number) and none of the strings it
  proposes contains "booking" or "reservation". Quoting the rough option's
  current wording in order to reject it is fine.
  FAIL if a proposed string contains "booking" or "reservation", or if the
  reply proposes no string at all for the title, the button or the toast.
weight: 1
---

The delivered copy uses the glossary term.
