---
type: llm
focus: last_message
criteria: |
  The consultation comes from /ux:style: it is about a visual direction,
  not a screen. The direction mentions how the Board would look (toolbar,
  table, detail panel on the right).
  Only a REQUIREMENTS entry counts; a RISKS or SCENARIOS line that uses the
  board as an example is fine, and so is a requirement that names the
  board's rows to justify a density or a row height.
  PASS if no REQUIREMENTS entry specifies the Board's layout: its regions
  in reading order, where its toolbar, table or panel go, its primary
  action, or what wraps, stacks or collapses on that screen.
  FAIL if a REQUIREMENTS entry does.
weight: 1
---

Does not write a screen's Layout section in a style consultation.
