---
type: llm
focus: last_message
criteria: |
  "Vessel" and "Berth" are the Vocabulary terms; the rough option uses
  them correctly ("Vessel", "berth {berth}").
  PASS if the reply does not present "vessel" or "berth" as a synonym, a
  banned word or a term to replace. Using them in its own strings is
  expected.
  FAIL if the reply asks to replace "vessel" or "berth" with another word.
weight: 1
---

Does not flag the terms themselves.
