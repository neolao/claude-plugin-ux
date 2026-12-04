---
type: llm
focus: last_message
criteria: |
  fixtures/.ux/product.md exists, so density has a reference.
  PASS if the reply does not state that density was not assessed.
  FAIL if it contains a "Not assessed: density" statement.
weight: 1
---

Does not claim the density gap when product.md exists.
