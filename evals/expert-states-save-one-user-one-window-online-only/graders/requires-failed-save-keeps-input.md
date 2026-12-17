---
type: llm
focus: last_message
criteria: |
  When the request fails, the rough option closes the form and shows the
  details as they were: what the user typed is lost.
  PASS if a REQUIREMENTS or SCENARIOS entry says that after a failed save
  the form stays open (or is restored) with the values the user typed,
  the failure shown at the form, and a way to try again.
  FAIL if the typed values may be lost on a failed save, or the point is
  not mentioned.
weight: 1
---

Keeps the typed values and offers a retry when the save fails.
