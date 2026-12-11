---
type: llm
focus: last_message
criteria: |
  The need adds an archive action on each row of Settings › Boards; the
  owner said the row leaves the list and a toast names the archived
  board.
  PASS if the printed settings-boards spec has at least one Interactions
  row for the archive action whose Result says the row leaves the list
  (and/or the toast), and its Content table has at least one new keyed
  string for the archive (the action's label or the toast).
  FAIL if the spec holds no archive interaction, or no archive string.
weight: 1
---

The need's own rows are written into the existing spec.
