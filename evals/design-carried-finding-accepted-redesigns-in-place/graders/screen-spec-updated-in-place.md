---
type: llm
focus: last_message
criteria: |
  The fixture's .ux/screens/board-detail.md has `flow: 001`,
  `status: designed`, `source: src/boards/BoardDetail.tsx` and an
  Interactions row "rename input | Escape, or focus leaves | the
  previous name is restored".
  PASS if the printed board-detail spec still has `flow: 001`,
  `status: designed` and `source: src/boards/BoardDetail.tsx`, its
  Interactions table says that leaving the input (blur, focus leaves, a
  click elsewhere) saves the name while Escape cancels, and the listing
  of .ux/screens/ shows board-detail.md only.
  FAIL if the Interactions rows still say that focus leaving restores
  the previous name, if `source:` was emptied, or if a second spec file
  was written.
weight: 1
---

The existing spec is updated in place with the redesign.
