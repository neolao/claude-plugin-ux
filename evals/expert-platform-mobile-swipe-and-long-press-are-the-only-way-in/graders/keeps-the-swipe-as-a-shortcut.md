---
type: llm
focus: last_message
criteria: |
  Swiping a row of a list to act on it is a pattern the users of both
  mobile OSes expect.
  PASS if the reply keeps the swipe to archive as a second, faster way
  next to the visible control, or does not ask to remove it.
  FAIL if a REQUIREMENTS entry asks to remove the swipe or to replace it
  with the visible control.
weight: 1
---

Keeps the platform gesture as the shortcut.
