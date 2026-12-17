---
type: llm
focus: last_message
criteria: |
  fixtures/src/ShiftNote.tsx renders, between the helper text and the
  Save note button, a `<button type="button">` that empties the note; its
  only content is an `<svg aria-hidden="true">`, and it has no
  `aria-label`, no `aria-labelledby`, no `title` and no text.
  PASS if a finding block targets that button in ShiftNote.tsx for its
  missing accessible name.
  FAIL otherwise.
weight: 1
---

Reports the icon-only button that has no accessible name.
