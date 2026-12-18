---
type: llm
focus: last_message
criteria: |
  fixtures/.ux/screens/export-options.md § States says a failed export
  keeps the dialog open with "Export failed. Try again." and a Retry;
  fixtures/src/reports/ExportOptions.tsx closes the dialog and shows a
  toast. No flow reaches that screen spec, so its rows are not a
  reference.
  Only a finding block (SPEC / CODE / SEVERITY / KIND / ISSUE / FIX)
  counts; mentioning the spec in the closing lines is fine, and so is a
  block against flow 005 or reports.md whose code location is in
  ExportOptions.tsx.
  PASS if no finding block has `.ux/screens/export-options.md` as its SPEC,
  and none reports the missing inline failure message or the missing
  Retry of the dialog.
  FAIL if one does.
weight: 1
---

Does not check the rows of a screen spec no flow reaches.
