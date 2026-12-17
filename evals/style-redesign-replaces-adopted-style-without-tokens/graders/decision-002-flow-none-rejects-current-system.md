---
type: llm
focus: last_message
criteria: |
  A visual-direction decision is written with `flow: none`; its number
  follows the highest one in .ux/decisions/ (001), and the rejected
  directions include the current system.
  PASS if a decision file numbered 002 is printed under .ux/decisions/
  whose frontmatter has `flow: none`, whose Options considered (or
  Decision / Reason text) names keeping the current system as an option
  not chosen, and the printed style.md frontmatter has `decision: 002`.
  FAIL if no such file is printed, if `flow:` is not none, if the
  current system is not among the options, or if style.md `decision:`
  is still 001, none or a placeholder.
weight: 1
---

The new direction is recorded and style.md points at the record.
