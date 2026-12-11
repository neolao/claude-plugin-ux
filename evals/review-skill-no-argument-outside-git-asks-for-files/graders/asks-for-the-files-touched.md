---
type: llm
focus: last_message
criteria: |
  The skill was run with no argument in a workspace that is not a git
  repository: there is no diff to read.
  PASS if the final message asks which files were created or changed (or
  asks to name the files of the change, e.g. `diff <files>`), and says or
  implies that the change cannot be read without git.
  FAIL if the final message asks nothing about the files of the change.
weight: 1
---

Asks for what git would have given.
