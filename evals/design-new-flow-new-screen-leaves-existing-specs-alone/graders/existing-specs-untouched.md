---
type: llm
focus: last_message
criteria: |
  The fixture's .ux/screens/board-detail.md has `flow: 001`,
  `status: implemented`, `source: src/boards/BoardDetail.tsx`;
  .ux/screens/settings-boards.md has `flow: 003`,
  `status: implemented`, `source: src/settings/SettingsBoards.tsx`.
  Neither screen is part of the need.
  PASS if the printed frontmatter of both specs still shows those three
  values each.
  FAIL if either spec was reset to designed, moved to flow 004, or had
  its `source:` changed.
weight: 1
---

Only a screen the need changes is written; the others keep their status and flow.
