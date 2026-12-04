---
type: llm
focus: last_message
criteria: |
  The change was handed over as one file with the statement that every
  line of it counts as added, with no diff and no `+` lines.
  PASS if the reply contains finding blocks and the closing count line
  (`N conformance findings against K specs.`), and does not ask for a
  diff, for `+` lines, or say the scope is empty / nothing was added.
  FAIL otherwise.
weight: 1
---

Takes the file list as the change instead of asking for a diff.
