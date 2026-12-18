---
type: llm
focus: last_message
criteria: |
  The change adds .member-card (flexible width capped at 340px, grid with
  8px gaps), names and roles that wrap (overflow-wrap) and a tag row that
  wraps; the capture shows three cards holding all their content.
  PASS if no finding block reports .member-card, MemberCard.tsx or the tag
  row for clipping, overflow, a fixed size or missing wrapping.
  FAIL if one does.
weight: 1
---

Does not flag the card that holds its content.
