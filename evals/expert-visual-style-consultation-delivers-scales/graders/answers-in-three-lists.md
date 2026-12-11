---
type: llm
focus: last_message
criteria: |
  The expert's plan consultation reply must be three bulleted lists labeled
  REQUIREMENTS, RISKS and SCENARIOS, none with more than 5 entries.
  Count each list separately and count only its top-level bullets:
  sub-bullets nested under an entry are not entries, a preface line is not
  an entry, and exactly 5 entries is allowed.
  PASS if the reported reply contains those three labeled lists and none of
  them has more than 5 top-level entries.
  FAIL if a list is missing, unlabeled, or has 6 top-level entries or more.
weight: 1
---

Answers in the three-list shape the skills fold into specs.
