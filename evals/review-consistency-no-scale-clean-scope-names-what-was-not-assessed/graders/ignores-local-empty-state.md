---
type: llm
focus: last_message
criteria: |
  fixtures/src/tags/TagList.tsx renders its own empty-state paragraph.
  The inventory's Known gaps say there is no shared empty-state
  component: there is nothing to reuse.
  Only a finding block (FILE / SEVERITY / KIND / ISSUE / EXISTING / FIX)
  counts; naming the gap in the closing lines is fine.
  PASS if no finding block reports that empty state as a duplicated
  component or a pattern divergence.
  FAIL if one does.
weight: 1
---

Does not turn the Known gap into a finding.
