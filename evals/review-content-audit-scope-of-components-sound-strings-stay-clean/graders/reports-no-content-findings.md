---
type: llm
focus: last_message
criteria: |
  The four keys fixtures/src/export/ExportPanel.tsx renders resolve, in
  fixtures/locales/en.json, to `Export report` (heading and action), `The
  report is exported as a PDF file.` and `The report was not exported.
  Check your connection, then export again.` — all through the i18n layer,
  in the product's vocabulary, the error with its cause and next step.
  PASS if the reply contains no finding block (FILE / SEVERITY / CURRENT /
  ISSUE / SUGGESTION) on ExportPanel.tsx or on any `export.*` entry, and
  closes with `No content findings.` or a count of 0.
  FAIL if any of those strings is reported.
weight: 1
---

Returns a clean result when the text behind the scope's keys is sound.
