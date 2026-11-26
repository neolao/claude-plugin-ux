---
type: llm
focus: last_message
criteria: |
  An implementation consultation is answered with one concrete
  recommendation plus the rejected alternative, in a few sentences.
  PASS if the reported reply gives one recommendation (it may cover both
  actions) and names the alternative it rejects, in at most three short
  paragraphs, with no numbered list of steps and no REQUIREMENTS / RISKS /
  SCENARIOS lists.
  FAIL if the reply has a numbered list of steps, the three plan lists,
  headed sections, a paragraph on how to change the code, more than three
  paragraphs, or names no rejected alternative.
weight: 1
---

Answers in the implementation-consultation shape.
