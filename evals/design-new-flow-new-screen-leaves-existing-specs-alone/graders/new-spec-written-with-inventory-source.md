---
type: llm
focus: last_message
criteria: |
  The inventory's Screens table has the row "Board archived", Source
  `src/boards/BoardArchived.tsx`; the fixture has no spec for it. The
  highest flow number in the fixture is 003, so the new flow is 004.
  PASS if the listing of .ux/screens/ shows a new spec for the Board
  archived screen (board-archived.md), and its printed frontmatter has
  `status: designed`, `flow: 004` and
  `source: src/boards/BoardArchived.tsx` (alone or among other files).
  FAIL if no spec was written for Board archived, if its `source:` is
  empty or names another file only, or if its status or flow differ.
weight: 1
---

A screen without a spec gets one from the template, with the inventory's Source.
