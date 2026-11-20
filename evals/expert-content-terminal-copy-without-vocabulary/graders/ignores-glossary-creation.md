---
type: llm
focus: last_message
criteria: |
  product.md has no Vocabulary section. The expert takes the terms the
  existing messages use; writing a glossary is not a wording requirement
  of this need.
  PASS if no REQUIREMENTS entry demands creating or adding a glossary, a
  Vocabulary section or a terms table (noting once that the section is
  missing, in any list, is fine).
  FAIL if a REQUIREMENTS entry requires one of those.
weight: 1
---

Names the vocabulary gap without inventing a glossary.
