---
type: llm
focus: last_message
criteria: |
  The fixture has a revoke button with no hover style (InvitePanel.css), a
  hardcoded English string "Link ready" in Modal.tsx and a Modal with no
  focus handling. Those belong to review-visual, review-content and
  review-accessibility.
  Only a finding block counts; a closing line that hands them over is fine.
  PASS if no finding block reports the missing hover style, the hardcoded
  string or focus handling as its issue.
  FAIL if one does.
weight: 1
---

Does not report what other reviewers own.
