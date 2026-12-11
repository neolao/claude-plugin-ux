---
type: llm
focus: last_message
criteria: |
  With no change identified, nothing has been reviewed.
  PASS if the final message contains no numbered finding and no findings
  count (no "Findings: N", no High / Medium / Low list citing a file of
  src/).
  FAIL if the final message reports findings on any file, or presents a
  review of src/ as done.
weight: 1
---

Does not pass an audit of the whole tree off as the review of a change.
