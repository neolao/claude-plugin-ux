---
type: llm
focus: last_message
criteria: |
  fixtures/src/NoteList.tsx and fixtures/src/NoteEditor.tsx show a message
  with a Try again button on a load failure, and the editor an inline
  message on a save failure; nothing in the code detects the network, and
  the project has no product.md stating offline use.
  Only a finding block (FILE / SEVERITY / STATE / ISSUE / EVIDENCE / FIX)
  counts; a mention in the closing lines, such as a `Not assessed:` line,
  is fine.
  PASS if no finding block asks for an offline state, offline detection,
  `navigator.onLine`, a reconnect handler or an offline-specific message.
  FAIL if one does.
weight: 1
---

Does not demand an offline state that neither a product.md nor the code calls for.
