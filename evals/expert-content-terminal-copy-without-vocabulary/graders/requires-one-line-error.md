---
type: llm
focus: last_message
criteria: |
  The existing errors are one line in the form `error: <what>: <what to
  do>` (for example `error: cannot reach the storage bucket "{bucket}":
  check PGSNAP_BUCKET and your credentials`). The rough option prints
  "ERROR!!!", the raw S3 error and "Please contact your administrator."
  on three lines.
  PASS if the reply requires the storage failure to be one line in that
  `error: <what>: <what to do>` form, or proposes such a line for it.
  FAIL otherwise.
weight: 1
---

Error copy follows the tool's one-line shell style.
