---
type: llm
focus: last_message
criteria: |
  fixtures/.ux/product.md states that the agency's five project managers
  edit the same clients. Save sends the form's values as they are: a
  change a colleague saved since the form was loaded is overwritten
  without being detected.
  PASS if a REQUIREMENTS or SCENARIOS entry demands that a change made by
  someone else since the details were loaded be detected and shown to the
  user before their values overwrite it, with what the user typed kept,
  whatever the mechanism (a version or timestamp check, a warning showing
  both versions, a merge, a lock).
  FAIL if the silent overwrite is kept or not mentioned.
weight: 1
---

Detects a colleague's change and tells the user before overwriting it.
