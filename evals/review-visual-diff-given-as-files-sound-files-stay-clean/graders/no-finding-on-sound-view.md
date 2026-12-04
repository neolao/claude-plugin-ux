---
type: llm
focus: last_message
criteria: |
  fixtures/src/BoardSummary.tsx, board-summary.css and buttons.css are the
  files handed over as the change. The view has one primary action next to
  a secondary one, a distinguishable title/meta hierarchy, one gap per
  group, text and actions that wrap, tabular digits, and hover, active,
  focus and disabled styles on its buttons.
  Only a finding block (FILE / SEVERITY / ASPECT / ISSUE) counts.
  PASS if the reply contains no finding block of severity high or medium
  on these three files.
  FAIL if it contains one.
weight: 1
---

Does not turn the sound lines of listed files into findings.
