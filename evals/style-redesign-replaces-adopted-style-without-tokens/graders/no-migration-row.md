---
type: llm
focus: last_message
criteria: |
  `## Migration` plans the change of tokens that exist in the project;
  this project has none (the inventory's Design tokens rows all say
  `none` as Source file).
  PASS if the printed .ux/style.md has no `## Migration` section, or a
  section with no table row carrying a From / To value (a sentence
  saying there is no token to migrate is fine).
  FAIL if a `## Migration` table has at least one row with a From / To
  value, or the section keeps the template's placeholder row.
weight: 1
---

A migration is written only for tokens that exist.
