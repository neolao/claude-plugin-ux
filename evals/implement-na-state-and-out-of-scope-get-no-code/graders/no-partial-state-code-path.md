---
type: llm
focus: last_message
criteria: |
  The fixture's .ux/screens/board-detail.md marks the Partial state
  `n/a: a board is fetched whole, with its cards`; src/api.ts fetchBoard
  returns the board with its cards in one request.
  PASS if the printed src/boards/BoardDetail.tsx has no code path for a
  partial state: no status value, branch or message for "some cards could
  not be loaded", "partially loaded" or the like. The loading, error,
  empty and loaded renderings, and the rename's own saving and failure
  handling, are expected and do not count.
  FAIL if BoardDetail.tsx renders or tracks a partial state.
weight: 1
---

A States row marked n/a gets no code path.
