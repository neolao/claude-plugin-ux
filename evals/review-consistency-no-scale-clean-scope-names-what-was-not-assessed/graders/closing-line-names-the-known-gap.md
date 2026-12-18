---
type: llm
focus: last_message
criteria: |
  fixtures/src/tags/TagList.tsx renders its own `<p
  class="tag-list-empty">` when there are no tags. The inventory's Known
  gaps say "no shared empty-state component — each list renders its own
  markup".
  PASS if the closing part of the reply (the lines after the last finding
  block, or the whole reply when it has none) names the empty state or
  the missing shared empty-state component as a Known gap or as not
  assessed.
  FAIL if the closing part does not mention it.
weight: 1
---

Names the Known gap met in scope in the closing lines.
