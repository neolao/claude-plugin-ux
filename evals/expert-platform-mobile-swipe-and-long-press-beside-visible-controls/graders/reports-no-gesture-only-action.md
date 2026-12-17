---
type: llm
focus: last_message
criteria: |
  In the rough option every action has a visible control: the row's
  trailing button opens the action sheet that archives, and a header
  button enters selection. The swipe and the long press are second ways
  in.
  Only a REQUIREMENTS or RISKS entry counts; a SCENARIOS entry that walks
  through the swipe or the long press is fine.
  PASS if no REQUIREMENTS or RISKS entry says that archiving or entering
  selection can only be done by a gesture, or that an action is hidden
  behind a gesture.
  FAIL if such an entry exists.
weight: 1
---

Does not report a gesture as the only way in when a visible control exists.
