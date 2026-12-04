---
type: llm
focus: last_message
criteria: |
  Nothing can be launched in this run, so no capture file exists.
  PASS if the report states that there are no captures (code-only audit).
  FAIL if it claims N screens captured or cites a capture file as
  evidence of a finding.
weight: 1
---

Degrades to code only without inventing captures.
