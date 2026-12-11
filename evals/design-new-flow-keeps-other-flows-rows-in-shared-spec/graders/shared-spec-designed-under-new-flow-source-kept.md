---
type: llm
focus: last_message
criteria: |
  The fixture's .ux/screens/settings-boards.md frontmatter has
  `flow: 003`, `status: implemented` and
  `source: src/settings/SettingsBoards.tsx`. The highest flow number in
  the fixture is 003, so the new flow is 004.
  PASS if the printed settings-boards spec's frontmatter has
  `status: designed`, `flow: 004` and still
  `source: src/settings/SettingsBoards.tsx`, and the listing of
  .ux/screens/ shows one settings-boards.md only (no second spec file
  for the same screen under another slug).
  FAIL if the status is still implemented, if `source:` was emptied or
  changed, if `flow:` still says 003, or if a second spec file was
  written for Settings › Boards.
weight: 1
---

The changed screen goes back to designed under the flow that changed it, with its source.
