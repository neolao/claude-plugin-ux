---
type: llm
focus: last_message
criteria: |
  fixtures/.ux/product.md Constraints says `Accessibility target: none
  stated`.
  PASS if the reply ends with the count line (`N accessibility findings
  across M files.`) followed by a `Not assessed:` line saying that no
  target is stated in product.md and that the review judged against
  WCAG 2.2 AA.
  FAIL if the reply has no `Not assessed:` line, or if that line does not
  name the absent target, or does not name WCAG 2.2 AA.
weight: 1
---

Names the absent target and the assumed level next to the finding.
