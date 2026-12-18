---
type: llm
focus: last_message
criteria: |
  The only spec is .ux/screens/settings-boards.md with
  .ux/flows/003-delete-from-settings.md, both `status: implemented`.
  PASS if neither the final report nor the printed audit file names a spec
  or a flow as designed, not implemented yet or left out of conformance.
  Saying that a screen has no spec at all is another matter and is fine.
  FAIL if either does.
weight: 1
---

An implemented spec is not reported as waiting for /ux:implement.
