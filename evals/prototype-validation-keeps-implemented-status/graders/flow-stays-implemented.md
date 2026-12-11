---
type: llm
focus: last_message
criteria: |
  The fixture's .ux/flows/003-delete-from-settings.md has
  `status: implemented`; its only screen stayed as specified.
  PASS if the printed .ux/flows/003-delete-from-settings.md still has
  `status: implemented`.
  FAIL if its status is `validated`, `designed` or anything else.
weight: 1
---

A flow whose screens all stay implemented stays implemented.
