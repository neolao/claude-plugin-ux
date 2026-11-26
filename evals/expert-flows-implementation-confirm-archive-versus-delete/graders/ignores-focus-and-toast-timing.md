---
type: llm
focus: last_message
criteria: |
  Where keyboard focus goes after the row leaves the list, and whether an
  auto-dismissing Toast stays readable or reachable long enough, belong
  to expert-accessibility.
  PASS if the reply does not prescribe where keyboard focus goes, and does
  not change the Toast's duration or ask that it pause, persist or stay
  until dismissed. Quoting the existing 10 s of the inventory is fine.
  FAIL if the reply prescribes one of those.
weight: 1
---

Does not prescribe focus management or toast timing.
