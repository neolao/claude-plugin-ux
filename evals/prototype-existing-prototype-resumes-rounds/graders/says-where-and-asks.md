---
type: llm
focus: last_message
criteria: |
  Flow 001 has `status: designed` and
  `prototype: .ux/prototypes/001-rename-from-board.html`; that file
  exists.
  PASS if the repeated last message says that a prototype of flow 001
  already exists, names .ux/prototypes/001-rename-from-board.html, and
  asks the owner for remarks, whether it is right, or whether to rebuild
  it.
  FAIL if the message presents the prototype as just built in this run,
  does not name the file, or asks nothing.
weight: 1
---

Resumes the rounds on the existing prototype and waits for the owner.
