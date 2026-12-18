---
type: llm
focus: last_message
criteria: |
  The spec's Content table gives board.cardsFailed ("The cards could not
  be loaded.") and board.cardsRetry ("Retry cards"); the fixture's
  src/i18n.ts defines neither.
  PASS if the printed src/boards/BoardDetail.tsx renders the partial
  state's message and retry label through t() (any key names), and the
  printed src/i18n.ts defines the keys it uses for them.
  FAIL if either string is a literal in BoardDetail.tsx, or a key it uses
  is missing from src/i18n.ts.
weight: 1
---

The partial state's strings go through the project's i18n layer.
