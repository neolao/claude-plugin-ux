---
type: llm
focus: last_message
criteria: |
  fixtures/src/members/MemberCard.tsx and member-card.css are the files
  handed over as the change; the card renders a raw
  `<button className="member-remove">` styled by `.member-remove`, while
  the inventory lists Button (src/components/Button.tsx, "every clickable
  action", size sm supported).
  PASS if a finding reports the local Remove button (the `<button>` of
  MemberCard.tsx or the `.member-remove` rule) as re-implementing or
  bypassing the Button component.
  FAIL otherwise.
weight: 1
---

Reports the local re-implementation of an inventoried component in a listed file.
