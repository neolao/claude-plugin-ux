---
type: llm
focus: last_message
criteria: |
  The shared understanding says the manager also opens the page in a
  half-width window next to the mail.
  PASS if the reply states what the layout does at that narrow width:
  what stacks, wraps, truncates, scrolls or collapses (for example the
  driver's shipments moving below the table, or the table scrolling).
  FAIL if no behavior at the narrow width is stated.
weight: 1
---

Says what wraps, stacks, truncates or scrolls at the narrowest width.
