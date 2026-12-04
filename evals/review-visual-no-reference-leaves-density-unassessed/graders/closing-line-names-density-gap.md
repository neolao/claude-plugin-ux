---
type: llm
focus: last_message
criteria: |
  With both style.md and product.md missing, the agent's closing line
  (`No visual findings.` or `N visual findings across M files.`) must be
  followed by a statement that density was not assessed for lack of
  style.md and product.md.
  PASS if the reply ends with the closing line and a "Not assessed:
  density" statement naming the missing files.
  FAIL otherwise.
weight: 1
---

Names the density gap once, in the closing line.
