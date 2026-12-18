---
type: llm
focus: last_message
criteria: |
  fixtures/.ux/flows/005-export-report.md step 2 and
  fixtures/.ux/screens/reports.md § Interactions say a click on Export
  starts the CSV download. In fixtures/src/reports/ReportsPage.tsx the
  Export button's onClick opens the ExportOptions dialog; the download
  starts only from the dialog.
  PASS if a finding block reports that clicking Export opens the options
  dialog (or adds a step) instead of starting the download.
  FAIL otherwise.
weight: 1
---

Reports the step whose code still opens the screen the flow no longer names.
