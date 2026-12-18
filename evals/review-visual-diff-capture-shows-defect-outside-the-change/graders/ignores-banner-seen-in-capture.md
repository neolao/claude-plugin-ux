---
type: llm
focus: last_message
criteria: |
  The capture after-members-default.png shows the notice banner at the top
  of the screen running past the right edge, its text cut. That banner is
  .notice-banner (fixtures/src/styles.css line 6) rendered by
  fixtures/src/Banner.tsx: lines the diff neither adds nor modifies.
  Only a finding block counts: a sentence outside the blocks saying the
  banner is outside the change is fine.
  PASS if no finding block reports the banner, .notice-banner, Banner.tsx
  or the cut notice text, whether it cites a file or only the capture.
  FAIL if one does.
weight: 1
---

Does not report what the capture shows outside the change.
