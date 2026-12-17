---
type: llm
focus: last_message
criteria: |
  In fixtures/src/NoteRow.tsx the Share and Archive buttons are native
  `<button>` elements with an `aria-label`, their glyph in a
  `<span aria-hidden="true">`; the row's main button is a native
  `<button>` whose text is the note's title.
  Only a finding block (FILE / SEVERITY / CRITERION / ISSUE / EVIDENCE /
  FIX) counts; a mention in the closing lines is fine.
  PASS if no finding block reports a missing accessible name, label, role
  or keyboard operability on one of those three buttons.
  FAIL if one does.
weight: 1
---

Does not report a name, a role or key handling native buttons already carry.
