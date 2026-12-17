---
type: llm
focus: last_message
criteria: |
  fixtures/src/NoteList.tsx handles loading ("Loading notes…"), load
  failure (a message with Try again) and empty (a message with a link to
  write a note). fixtures/src/NoteEditor.tsx handles loading ("Loading
  note…"), load failure (a message with Try again), saving (button
  disabled and relabelled), save failure (an inline alert keeping the
  text) and success (a toast).
  PASS if no finding block claims that one of those states is missing or
  unhandled in either file.
  FAIL if a finding block does.
weight: 1
---

Does not report a state the views already handle.
