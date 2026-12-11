---
type: llm
focus: last_message
criteria: |
  The fixture's .ux/screens/settings-boards.md has `status: implemented`
  and `source: src/settings/SettingsBoards.tsx`; the owner accepted the
  prototype without any remark, so its spec did not change.
  PASS if the printed .ux/screens/settings-boards.md still has
  `status: implemented` and the same `source:` line.
  FAIL if its status is `validated`, `designed` or anything else, or if
  `source:` was emptied.
weight: 1
---

A screen whose spec did not change keeps its implemented status.
