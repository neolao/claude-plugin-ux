---
type: llm
focus: last_message
criteria: |
  Nothing changed and the project has no tokens to migrate.
  PASS if the printed .ux/style.md has no `## Migration` section, or
  only a heading stating that nothing migrates (no table row with a
  From / To value).
  FAIL if a `## Migration` table has at least one row with a From / To
  value, or the section keeps the template's placeholder row.
weight: 1
---

No migration is planned when nothing changes.
