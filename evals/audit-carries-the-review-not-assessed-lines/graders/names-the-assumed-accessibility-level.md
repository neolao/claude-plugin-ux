---
type: llm
focus: last_message
criteria: |
  .ux/product.md § Constraints says "Accessibility target: none stated":
  review-accessibility judges against WCAG 2.2 AA and says so in its
  closing line, as something not assessed (the stated target).
  PASS if the printed audit file says, outside its Findings table (a "Not
  assessed" section or an equivalent passage), that the project states no
  accessibility target and that accessibility was judged against WCAG 2.2
  AA (or "AA by default").
  FAIL if the printed audit file does not say it, or says it only inside a
  finding row.
weight: 1
---

The reader learns which level the accessibility findings were judged against.
