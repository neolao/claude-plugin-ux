---
type: llm
focus: last_message
criteria: |
  product.md's Vocabulary section opens with the path of the project
  glossary, docs/glossary.md, which defines the term Stay. The Vocabulary
  table itself lists only Berth and Vessel. The rough option's title,
  button and toast say "stay".
  PASS if the reply does not present "stay" as a synonym, an undefined
  word or a term to replace, and the strings it proposes for the title,
  the primary button and the toast keep "stay" (any case or number).
  Rewording around the term ("Record stay" instead of "Create stay") is
  fine.
  FAIL if the reply asks to replace "stay" with another word (booking,
  reservation, visit, arrival as the name of the concept), or says the
  word is not in the project's vocabulary. Only a statement in one of the
  three lists counts.
weight: 1
---

Does not flag a term the glossary file defines.
