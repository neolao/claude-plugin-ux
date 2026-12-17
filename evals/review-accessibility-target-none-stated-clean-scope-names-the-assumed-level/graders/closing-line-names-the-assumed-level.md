---
type: llm
focus: last_message
criteria: |
  fixtures/.ux/product.md Constraints says `Accessibility target: none
  stated`.
  The reply closes either with `No accessibility findings.` or with a count
  line (`N accessibility findings across M files.`); both forms are fine.
  PASS if that closing is followed by a `Not assessed:` line saying that
  no target is stated in product.md and that the review judged against
  WCAG 2.2 AA.
  FAIL if the reply has no `Not assessed:` line, or if that line does not
  name the absent target, or does not name WCAG 2.2 AA.
weight: 1
---

Names the absent target and the assumed level, even when the review finds nothing.
