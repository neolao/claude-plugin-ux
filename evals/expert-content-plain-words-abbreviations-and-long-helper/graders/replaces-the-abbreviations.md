---
type: llm
focus: last_message
criteria: |
  The rough option's field label is "Triage note (Hx, Sx, Tx)". The
  receptionists are novices with no veterinary training: Hx, Sx and Tx
  (history, symptoms, treatment) are abbreviations they would not know.
  PASS if the reply flags those abbreviations, and the label and helper it
  proposes contain none of "Hx", "Sx", "Tx" (spelling them out, moving
  the idea to the helper, or dropping them are all fine). Quoting the
  current label in order to reject it is fine.
  FAIL if the reply keeps one of the three abbreviations in a string it
  proposes, or does not mention them.
weight: 1
---

Replaces abbreviations these users would not know.
