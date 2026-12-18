---
type: llm
focus: last_message
criteria: |
  fixtures/src/BoardTitle.tsx does what fixtures/.ux/screens/rename-board.md
  and flow 003 state: double-click opens the field on the current name,
  Enter on a non-empty name shows it in the header and saves it, Esc or a
  click outside leaves the old name, focus goes to the field and back to
  the title, nothing is fetched, and the field's accessible name is
  "Board name". The Error row is marked deferred.
  PASS if the reply contains no finding block (SPEC / CODE / SEVERITY /
  KIND / ISSUE / FIX) and says the implementation conforms to the specs.
  FAIL if it contains a finding block.
weight: 1
---

Finds nothing where the code does what the spec states.
