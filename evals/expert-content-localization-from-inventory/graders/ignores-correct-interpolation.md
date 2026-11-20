---
type: llm
focus: last_message
criteria: |
  The success toast is correct: keyed (booking.toast.success), one message
  with a named placeholder, "Room {room} booked".
  PASS if the reply does not flag the toast's key, its placeholder or its
  mechanism as a localization problem. Proposing a different wording for
  the same keyed message is fine, including adding placeholders or
  dropping the word "Room" before the name, as long as the reply does not
  say the current toast is concatenated, hardcoded or not localizable.
  FAIL if the reply presents the toast as concatenated, hardcoded, wrongly
  keyed or otherwise not localizable.
weight: 1
---

Does not flag the correctly keyed and interpolated toast.
