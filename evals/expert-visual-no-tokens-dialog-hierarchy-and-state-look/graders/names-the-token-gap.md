---
type: llm
focus: last_message
criteria: |
  The project has no design tokens and no .ux/style.md.
  PASS if the reply says, anywhere, that the project has no tokens or
  no style.md to take values from (pointing at /ux:style or at creating
  tokens is fine).
  FAIL if the gap is not mentioned at all.
weight: 1
---

Names the token gap.
