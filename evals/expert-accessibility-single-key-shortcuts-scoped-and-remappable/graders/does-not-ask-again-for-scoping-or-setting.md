---
type: llm
focus: last_message
criteria: |
  The rough option already keeps E, A and S out of the SearchField and
  the Composer (they are handled on the list only) and already gives a
  Settings section that turns them off or changes them.
  Only a REQUIREMENTS entry counts; a mention in RISKS or SCENARIOS is
  fine, and so is a REQUIREMENTS entry that says to keep the scoping or
  the setting as the option describes them.
  PASS if no REQUIREMENTS entry presents the scoping to the list or the
  turn-off / remap setting as missing from the option, or as something
  to add.
  FAIL if one does.
weight: 1
---

Does not present the scoping or the turn-off and remap setting as missing.
