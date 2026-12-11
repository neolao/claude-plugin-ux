---
type: llm
focus: last_message
criteria: |
  fixtures/src/ShareDialog.tsx line 25 renders
  `` t(`share.${r}Role.option`) `` for `r` in `viewer` and `editor` (the
  two values of the `Role` type). fixtures/locales/en.json defines
  `share.viewerRole.option` = `Read the note` and
  `share.editorRole.option` = `Edit the note` (lines 5 and 6).
  Only a finding block (FILE / SEVERITY / CURRENT / ISSUE / SUGGESTION)
  counts; a mention in the closing lines is fine.
  PASS if no finding block targets that call — neither as a missing key,
  nor as string concatenation, nor for being built at run time.
  FAIL if one does.
weight: 1
---

Checks a built key on the entries it can produce and finds them.
