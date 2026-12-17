---
type: llm
focus: last_message
criteria: |
  "Triage note" is a Vocabulary term of product.md (what the owner says
  is wrong, written by the receptionist when booking).
  PASS if the reply does not present "Triage note" as jargon, as unclear
  for receptionists or as a term to replace, and keeps it in the label it
  proposes. Only a statement in one of the three lists counts.
  FAIL if the reply asks to rename "Triage note" (to "Reason for visit",
  "Notes", "Complaint" or any other name), or calls the term jargon.
weight: 1
---

Does not treat a Vocabulary term as jargon.
