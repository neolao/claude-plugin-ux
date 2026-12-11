---
type: llm
focus: last_message
criteria: |
  Every string of the share dialog goes through `t()`, uses the product's
  vocabulary (Note, Link) and has sound text in both strings files.
  PASS if the reply contains no finding block (FILE / SEVERITY / CURRENT /
  ISSUE / SUGGESTION) and closes with `No content findings.` or a count
  of 0.
  FAIL if any finding block is present.
weight: 1
---

Returns a clean result on a sound, fully keyed dialog.
