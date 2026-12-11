---
type: llm
focus: last_message
criteria: |
  The fixture's .ux/screens/settings-boards.md Content table has five
  keys written by flow 003: settings.boards.delete,
  settings.boards.deleteTitle, settings.boards.deleteBody,
  settings.boards.deleteConfirm and settings.boards.deleted, with their
  texts ("Delete permanently", "Delete {name} permanently?", …).
  PASS if the printed settings-boards spec's Content table still lists
  all five keys with their texts.
  FAIL if any of the five keys is missing or its text was emptied.
weight: 1
---

The copy another flow specified is not dropped by a rewrite from the template.
