---
type: llm
focus: last_message
criteria: |
  Archive is reversible (Unarchive brings the project back as it was), so
  a confirmation dialog before it is a needless step for a daily expert.
  PASS if the reply recommends removing the ConfirmDialog before Archive
  and taking back a mistaken archive with an Undo (for example an Undo
  action in the Toast that calls onUnarchive) instead.
  FAIL if the reply keeps a confirmation before Archive, or removes it
  without giving any way to take the archive back.
weight: 1
---

Prefers undo to confirmation on the reversible action.
