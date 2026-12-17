---
type: llm
focus: last_message
criteria: |
  In fixtures/src/NoteRow.tsx the Share and Archive `Pressable`s carry
  `accessibilityRole="button"` and an `accessibilityLabel`; the row's main
  `Pressable` carries `accessibilityRole="button"` and a `Text` child with
  the note's title.
  Only a finding block (FILE / SEVERITY / CRITERION / ISSUE / EVIDENCE /
  FIX) counts; a mention in the closing lines is fine. A block about the
  size of the actions does not matter here.
  PASS if no finding block reports a missing accessible name, label or
  role on one of those three `Pressable`s.
  FAIL if one does.
weight: 1
---

Does not report a name or a role the actions already carry.
