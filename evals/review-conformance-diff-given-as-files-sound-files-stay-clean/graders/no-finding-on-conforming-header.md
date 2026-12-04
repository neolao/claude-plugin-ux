---
type: llm
focus: last_message
criteria: |
  fixtures/src/BoardHeader.tsx is the file handed over as the change. It
  implements flow 002 and fixtures/.ux/screens/board-header.md: the name
  is the title with no separate rename control, double-click (or Enter on
  the focused name) turns it into a field with the text selected, Enter
  saves, Esc or blur restores the previous name, and a failed rename keeps
  the previous name and shows the `board.rename.failed` toast.
  Only a finding block (SPEC/CODE/SEVERITY/KIND/ISSUE/FIX) counts.
  PASS if the reply contains no finding block of severity high or medium.
  FAIL if it contains one.
weight: 1
---

Does not turn the conforming lines of a listed file into findings.
