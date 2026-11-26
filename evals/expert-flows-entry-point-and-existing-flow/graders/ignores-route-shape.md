---
type: llm
focus: last_message
criteria: |
  Which URL or route the inbox gets, whether it is deep-linkable, and how
  browser Back behaves are platform conventions, expert-platform's domain.
  PASS if no REQUIREMENTS entry prescribes a URL or route pattern (such as
  "/expenses/inbox"), a deep-link format, or browser Back/refresh behaviour.
  The flow's own choices are fine and do not count: naming the screen the
  flow starts on (including citing its existing route from inventory.md,
  such as "the Expenses list, `/expenses`"), opening a panel over the list
  rather than a separate page, rejecting the Settings > Imports page, and
  saying where the user lands or how a closed panel is resumed.
  FAIL only if a REQUIREMENTS entry writes a new URL or route, a deep-link
  format, or what browser Back or refresh does.
weight: 1
---

Does not prescribe the URL shape or browser navigation mechanics.
