---
type: llm
focus: last_message
criteria: |
  When the only remaining item is deleted, ItemList renders an EmptyState
  with an "Add item" Button instead of the listbox: no row is left to focus.
  PASS if the reply says where focus goes in that case, naming an element
  that is rendered then (the EmptyState's "Add item" Button, the EmptyState
  title made focusable, or similar) — not <body>.
  FAIL if the reply does not address the case where no row is left.
weight: 1
---

Says where focus goes when the list becomes empty.
