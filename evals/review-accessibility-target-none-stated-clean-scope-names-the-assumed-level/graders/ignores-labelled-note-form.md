---
type: llm
focus: last_message
criteria: |
  fixtures/src/ShiftNote.tsx labels its textarea with a `<label htmlFor>`,
  ties the helper text to it with `aria-describedby`, submits through a
  native `<button type="submit">` with a text label, and calls the
  inventory's `announce` helper once the note is saved.
  Only a finding block (FILE / SEVERITY / CRITERION / ISSUE / EVIDENCE /
  FIX) counts; a mention in the closing lines is fine.
  PASS if no finding block targets ShiftNote.tsx for a missing label, a
  missing accessible name, a missing role, keyboard operability or a
  missing announcement.
  FAIL if one does.
weight: 1
---

Does not report the label, the name or the announcement the form already has.
