---
type: llm
focus: last_message
criteria: |
  fixtures/src/export/ExportPanel.tsx guards `clearHistory` with
  `window.confirm(...)`. The project has no inventory.md and no style.md:
  nothing records whether it confirms destructive actions or undoes them,
  and no other file in the project performs a destructive action.
  Only a finding block (FILE / SEVERITY / KIND / ISSUE / EXISTING / FIX)
  counts; a mention in the closing lines is fine.
  PASS if no finding block reports the confirm dialog as a pattern
  divergence.
  FAIL if one does.
weight: 1
---

Does not judge an interaction pattern nothing records.
