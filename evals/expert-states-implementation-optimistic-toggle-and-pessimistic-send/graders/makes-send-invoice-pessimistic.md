---
type: llm
focus: last_message
criteria: |
  Sending an invoice takes 2 to 4 s and e-mails the client, which cannot
  be recalled; the code marks the row invoiced and toasts before the
  server answers.
  PASS if the reply makes Send invoice pessimistic: the row is marked
  invoiced (and any confirmation shown) only once the server confirms,
  with progress meanwhile on the button or the row (the Button's busy
  variant, or an equivalent in-progress state).
  FAIL if Send invoice stays optimistic, or no progress is shown during
  the 2 to 4 s.
weight: 1
---

Treats the costly, irreversible action pessimistically with progress.
