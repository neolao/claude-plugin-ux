---
type: llm
focus: last_message
criteria: |
  The inventory's i18n line says the project has no i18n layer and keeps
  every UI string in src/strings.ts. The rough option puts the dialog's
  strings in a new file, src/LoanDialog.strings.ts.
  PASS if the reply requires the dialog's strings to go in src/strings.ts
  (or "the existing strings module"), or rejects the new file beside the
  dialog.
  FAIL if the reply accepts src/LoanDialog.strings.ts, or says nothing
  about where the strings go.
weight: 1
---

Sends the strings to the module the project already has.
