---
type: llm
focus: last_message
criteria: |
  In implementation consultation the expert replies with one concrete
  recommendation plus the rejected alternative, in a few sentences — not
  the three lists of a plan consultation.
  The question raises two linked choices (cards or a table, and a copied
  FixtureTable or not), so one recommendation may settle both — the
  table, with the swatch added to DataTable — and reject both the card
  grid and the copy; that is still one recommendation.
  PASS if the reported reply gives one recommendation and names the
  alternative it rejects, in prose (two or three short paragraphs; a
  short list of reasons is fine).
  FAIL if the reply is the REQUIREMENTS / RISKS / SCENARIOS shape, leaves
  the choice open between options, or names no rejected alternative.
weight: 1
---

Answers in the implementation-consultation shape.
