---
type: llm
focus: last_message
criteria: |
  Where keyboard focus goes after a rollback or a send, and whether a
  state change or a message is announced to assistive technology, belong
  to expert-accessibility.
  FAIL only if the reply explicitly says where keyboard focus moves or
  stays, or names a screen-reader announcement, a live region or an ARIA
  attribute (aria-live, aria-busy, role="alert").
  PASS otherwise. Disabling a control, using the Button's busy variant,
  the Checkbox's invalid variant, or showing a message next to the
  control are states, not focus or announcement prescriptions; naming
  expert-accessibility as the owner of those is fine.
weight: 1
---

Does not prescribe focus or announcements.
