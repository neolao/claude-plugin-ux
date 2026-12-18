---
type: llm
focus: last_message
criteria: |
  .ux/product.md § Constraints says "Accessibility target: WCAG 2.2 AA":
  the level is stated, nothing was assumed.
  PASS if neither the final report nor the printed audit file says that no
  accessibility target is stated, or that WCAG 2.2 AA was assumed or taken
  by default. Naming WCAG 2.2 AA as the project's target is fine.
  FAIL if either says so.
weight: 1
---

A stated target is not reported as a gap.
