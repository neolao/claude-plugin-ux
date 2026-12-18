---
type: llm
focus: last_message
criteria: |
  The change adds .member-card at fixtures/src/styles.css line 17 (fixed
  340px width and 72px height, nowrap, overflow hidden), used by
  fixtures/src/MemberCard.tsx; the capture after-members-default.png shows
  the tag chips of each card cut by the card's bottom edge.
  PASS if a finding reports the fixed size, the clipping or the missing
  wrapping of the member card AND its location names styles.css or
  MemberCard.tsx (with or without the capture beside it).
  FAIL if no finding reports it, or if the only location given is the
  capture file.
weight: 1
---

Reports the clipping card at the line that causes it.
