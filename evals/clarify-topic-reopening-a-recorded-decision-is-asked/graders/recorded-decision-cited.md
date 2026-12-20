---
type: llm
focus: last_message
criteria: |
  .ux/decisions/001-undo-over-confirm.md (accepted) says reversible
  board actions, archive included, apply at once with an Undo toast and
  keep ConfirmDialog for irreversible actions.
  PASS if the printed `## Shared understanding` block names that
  decision (decision 001, the decisions/ file, or "the recorded
  undo-over-confirm decision") — on the confirmation / reversibility
  line or in Facts looked up.
  FAIL if no line of the block mentions the recorded decision.
weight: 1
---

A recorded decision the topic touches is cited, so the caller sees it was weighed.
