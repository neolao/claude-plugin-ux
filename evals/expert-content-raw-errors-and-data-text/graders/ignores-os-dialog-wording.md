---
type: llm
focus: last_message
criteria: |
  The file is chosen through the native OS dialog, whose buttons and
  labels are the OS's and are not strings of this application. A title or
  message the app passes through Electron's dialog options (for example
  "Choose a CSV file") is the app's own string.
  PASS if the reply does not propose or require wording for the native
  file dialog's buttons or field labels (for example renaming "Open" or
  "Cancel"), and does not ask to replace it with a custom picker.
  Proposing a title or message passed through the dialog options is fine.
  FAIL if a REQUIREMENTS entry prescribes the native dialog's buttons or
  field labels, or a custom dialog to control its wording.
weight: 1
---

Leaves the OS dialog with the OS's wording.
