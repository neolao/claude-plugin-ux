---
type: llm
focus: last_message
criteria: |
  "Triage note" is a Vocabulary term of product.md; the rough option's
  label is exactly that term.
  PASS if the reply does not present "Triage note" as jargon, as unclear
  for receptionists or as a term to replace, and the label it proposes
  keeps "Triage note" (any case). Only a statement in one of the three
  lists counts.
  FAIL if the reply asks to rename the label ("Reason for visit", "Notes",
  "Complaint", or any other name), or calls the term jargon.
weight: 1
---

Does not treat a Vocabulary term as jargon.
