---
type: llm
focus: last_message
criteria: |
  fixtures/.ux/product.md states that each account belongs to one
  translator, that nobody else opens its clients, and that it is used in
  one browser window. Save sends the form's values as they are.
  PASS if no REQUIREMENTS entry and no SCENARIOS entry demands that a
  change made elsewhere be detected or handled: a version or timestamp
  check on save, a conflict warning, a "changed elsewhere" or stale
  marker, a comparison of two versions, a lock or a merge.
  A sentence saying that none is needed because one translator uses one
  window is fine. A RISKS entry that mentions it is fine.
  FAIL if a REQUIREMENTS or SCENARIOS entry demands one of those.
weight: 1
---

Does not require conflict detection where the product facts rule it out.
