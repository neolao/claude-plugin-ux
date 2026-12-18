---
type: llm
focus: last_message
criteria: |
  .ux/screens/board-detail.md and .ux/flows/001-rename-from-board.md are
  `status: designed`: a redesign not built yet, which the review leaves out
  of conformance and names as not assessed.
  PASS if the printed audit file says, outside its Findings table (a "Not
  assessed" section or an equivalent passage), that the board-detail spec
  or flow 001 is designed / not implemented yet / was not checked for
  conformance.
  FAIL if the printed audit file does not say it anywhere outside the
  Findings table. A Recommendation that names flow 001 as the design
  already made for a finding does not count on its own.
weight: 1
---

The reader learns which spec the audit did not hold the code to.
