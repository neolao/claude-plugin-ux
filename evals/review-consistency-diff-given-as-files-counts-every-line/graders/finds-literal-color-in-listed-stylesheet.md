---
type: llm
focus: last_message
criteria: |
  fixtures/src/members/member-card.css is one of the files handed over as
  the change; `.member-role` has `color: #6b7280`, the light value of
  `--color-text-muted` in src/tokens.css, written as a literal.
  PASS if a finding reports that color (#6b7280 or the `.member-role`
  line) as a literal bypassing the color tokens (or as not following the
  dark theme).
  FAIL otherwise.
weight: 1
---

Reports the literal color of a listed file.
