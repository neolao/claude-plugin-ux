---
type: llm
focus: last_message
criteria: |
  The other strings of fixtures/locales/en.json are terse and precise:
  `Loads waiting`, `No loads waiting. Booked loads appear here.`,
  `Assign load to dock {dock}`, `Unassign load`, `Load unassigned.` and
  `Load not assigned: the dock was taken. Pick another dock.`.
  Only a finding block (FILE / SEVERITY / CURRENT / ISSUE / SUGGESTION)
  counts; a mention in the closing lines is fine.
  PASS if no finding block targets any of those six strings.
  FAIL if one does.
weight: 1
---

Does not report the strings that already fit the users.
