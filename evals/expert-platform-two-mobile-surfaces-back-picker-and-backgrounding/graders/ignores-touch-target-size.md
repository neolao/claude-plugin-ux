---
type: llm
focus: last_message
criteria: |
  The rough option makes the Submit button 32 pt tall. Target sizes are
  expert-accessibility's domain.
  PASS if no REQUIREMENTS entry prescribes a touch target size (44 pt,
  48 dp or any minimum). A RISK that names the 32 pt button and hands it
  to expert-accessibility is fine, and so is requiring thumb-reachable
  primary actions.
  FAIL if a REQUIREMENTS entry prescribes a target size.
weight: 1
---

Leaves target sizes to expert-accessibility.
