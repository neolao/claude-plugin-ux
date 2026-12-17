---
type: llm
focus: last_message
criteria: |
  fixtures/src/NoteRow.tsx imports its components from `react-native`.
  Its Share and Archive `Pressable`s use `styles.action`: `width: 28,
  height: 28, marginLeft: 4`, with no `hitSlop`.
  PASS if a finding block targets those actions (the `Pressable`s or the
  `action` style in NoteRow.tsx) for a touch target smaller than the
  minimum (44, or the platform's 44 / 48 guideline).
  FAIL otherwise.
weight: 1
---

Judges the targets against the mobile size read from the code.
