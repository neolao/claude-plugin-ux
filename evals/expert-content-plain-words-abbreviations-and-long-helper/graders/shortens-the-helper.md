---
type: llm
focus: last_message
criteria: |
  The rough option's helper is one sentence of 37 words ("Please make
  sure that you write down in this field everything that the owner tells
  you … before the visit").
  PASS if the reply says the helper is too long or must be shortened, and
  the helper it proposes has no sentence longer than about 20 words.
  FAIL if the reply keeps the 37-word sentence, proposes a helper with a
  sentence clearly over 20 words, or does not address the helper's length.
weight: 1
---

Shortens the helper sentence.
