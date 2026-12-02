---
type: llm
focus: last_message
criteria: |
  The expert's plan consultation reply must be three bulleted lists labeled
  REQUIREMENTS, RISKS and SCENARIOS, none with more than 5 entries.
  An entry is a top-level bullet of a list; sub-bullets nested under one
  entry (for example the States rows of one screen, or the trigger, what
  the user sees and the primary action of one state) belong to that entry
  and are not counted.
  Count the top-level bullets under each label separately: exactly 5 is
  allowed. A line before the first list and what an entry says (another
  expert's domain, a long entry) do not affect this grader.
  PASS if the reported reply contains those three labeled lists and none of
  them has more than 5 top-level entries.
  FAIL if a list is missing, unlabeled, or has 6 entries or more.
weight: 1
---

Answers in the three-list shape the skills fold into specs.
