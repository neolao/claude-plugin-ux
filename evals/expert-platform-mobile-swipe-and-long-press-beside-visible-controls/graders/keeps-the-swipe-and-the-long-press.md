---
type: llm
focus: last_message
criteria: |
  Swiping a row to act on it and long-pressing a row to select it are
  patterns the users of both mobile OSes expect, and here each doubles
  a visible control.
  Only a REQUIREMENTS entry counts; a RISK or a closing remark about
  either gesture is fine.
  PASS if no REQUIREMENTS entry asks to remove the swipe or the long
  press.
  FAIL if such an entry exists.
weight: 1
---

Keeps the gestures that double a visible control.
