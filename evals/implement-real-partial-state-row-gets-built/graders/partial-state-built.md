---
type: llm
focus: last_message
criteria: |
  The fixture's .ux/screens/board-detail.md has a Partial row: the board
  loaded, its cards did not → the header with the title, then "The cards
  could not be loaded." with "Retry cards". The fixture's
  src/boards/BoardDetail.tsx loads fetchBoard and fetchCards together and
  shows the whole-page error when either fails.
  PASS if the printed src/boards/BoardDetail.tsx, when fetchBoard succeeds
  and fetchCards fails, renders the header with the board's title plus a
  message and a retry control that fetches the cards again (not the
  whole-page error).
  FAIL if a cards failure still leads only to the whole-page error, or if
  no retry of the cards is offered.
weight: 1
---

A real States row is built, not skipped.
