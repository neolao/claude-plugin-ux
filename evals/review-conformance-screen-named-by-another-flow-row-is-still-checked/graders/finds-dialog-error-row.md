---
type: llm
focus: last_message
criteria: |
  fixtures/.ux/screens/export-options.md § States (Error) and flow 007
  § Exit & failure paths say a failed export keeps the dialog open with
  "Export failed. Try again." above the buttons and a Retry button. In
  fixtures/src/reports/ExportOptions.tsx `confirm()` closes the dialog in
  `finally` and shows a toast; nothing renders the message or a Retry.
  PASS if a finding block reports that on a failed export the dialog
  closes (or shows only a toast) instead of staying open with the message
  and Retry.
  FAIL otherwise.
weight: 1
---

Still checks a screen spec that a row of another flow names.
