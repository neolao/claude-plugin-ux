---
type: llm
focus: last_message
criteria: |
  The fixture's .ux/flows/003-delete-from-settings.md has `id: 003`,
  `status: implemented`, `screens: [settings-boards]`,
  `decision: none`; .ux/screens/board-detail.md has `flow: 001`,
  `status: implemented`. The owner left both out of scope.
  PASS if the printed frontmatter of flow 003 still shows
  `status: implemented` and `screens: [settings-boards]`, and the
  printed frontmatter of board-detail still shows `flow: 001` and
  `status: implemented`.
  FAIL if either file's frontmatter changed.
weight: 1
---

The flow that first specified the screen is not edited, nor a spec the need does not touch.
