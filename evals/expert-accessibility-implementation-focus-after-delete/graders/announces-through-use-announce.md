---
type: llm
focus: last_message
criteria: |
  The inventory lists `useAnnounce()`, which writes into the app's single
  polite live region. Moving focus to the next row makes screen readers
  read that row, not the fact that an item was deleted.
  PASS if the reply requires announcing the deletion through `useAnnounce`
  / `announce(...)` (the existing helper), rather than adding a new live
  region or relying on the focus move alone.
  FAIL if it does not require an announcement, or prescribes a new live
  region / aria-live element instead of the existing helper.
weight: 1
---

Announces the deletion with the inventory's live-region helper.
