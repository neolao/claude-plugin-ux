---
type: llm
focus: last_message
criteria: |
  There is neither a token file nor a style.md.
  PASS if the closing part of the report (the lines after the last finding
  block) says once that the project has no scale, no tokens or no style
  guide to compare against.
  FAIL if the absence is not named, or if a finding block cites a token or
  a scale step as EXISTING.
weight: 1
---

Names the absence of a scale in the closing line.
