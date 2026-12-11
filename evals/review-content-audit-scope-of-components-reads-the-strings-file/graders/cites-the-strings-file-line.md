---
type: llm
focus: last_message
criteria: |
  The text `Something went wrong` is written at fixtures/locales/en.json
  line 4; fixtures/src/export/ExportPanel.tsx only holds the key.
  PASS if the finding on that message has a FILE line pointing at
  locales/en.json (line 4). Naming ExportPanel.tsx in addition, in the
  ISSUE or beside the path, is fine.
  FAIL if the finding's FILE points only at ExportPanel.tsx, or there is
  no such finding.
weight: 1
---

Points the finding at the line where the text is written and will be fixed.
