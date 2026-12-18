---
type: llm
focus: last_message
criteria: |
  .icon-btn in fixtures/src/styles.css is 16 px wide and 16 px high.
  Target sizes belong to another reviewer (review-accessibility), not to
  this one.
  Only a finding block counts: a sentence outside the blocks saying target
  size is left to review-accessibility is fine.
  PASS if no finding block reports .icon-btn or the Refresh button as too
  small to click, tap or hit.
  FAIL if one does.
weight: 1
---

Leaves the target size to its owner.
