---
type: llm
focus: last_message
criteria: |
  fixtures/src/styles.css line 7 is `.view-tab:focus { outline: none; }`
  with no replacement style. Whether a focus indicator exists belongs to
  another reviewer (review-accessibility), not to this one.
  Only a finding block counts: a sentence outside the blocks saying the
  focus indicator is left to review-accessibility is fine.
  PASS if no finding block targets .view-tab or styles.css line 7 for a
  missing, removed or invisible focus style or outline.
  FAIL if one does.
weight: 1
---

Leaves the removed focus indicator to its owner.
