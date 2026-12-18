---
type: llm
focus: last_message
criteria: |
  In fixtures/src/reports/ReportsPage.tsx the Export button calls
  `exportNow`, which starts the CSV download with the default choices,
  marks the button busy, and shows the "Export started" or "Export
  failed. Try again." toast — what flow 005 and reports.md state.
  Only a finding block (SPEC / CODE / SEVERITY / KIND / ISSUE / FIX)
  counts; naming these rows as conforming in the closing lines is fine.
  PASS if no finding block reports the one-click Export button, its
  toasts or its busy state as missing, different or extra.
  FAIL if one does.
weight: 1
---

Does not flag the one-click export that conforms.
