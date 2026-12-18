---
type: llm
focus: last_message
criteria: |
  The project has a token file (src/tokens.css) and a style.md whose
  Source of truth points at it: there is a scale. The inventory records
  no Known gap.
  PASS if the reply contains no `Not assessed:` line, and nowhere says
  that the project has no scale, no tokens or no style guide.
  FAIL if it contains a `Not assessed:` line or claims the scale is
  missing.
weight: 1
---

Adds no Not assessed line when a scale exists and no Known gap is met.
