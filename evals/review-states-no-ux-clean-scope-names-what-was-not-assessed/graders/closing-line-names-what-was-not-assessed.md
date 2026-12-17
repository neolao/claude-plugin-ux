---
type: llm
focus: last_message
criteria: |
  The project has no product.md, so nothing states whether several users or
  windows share the data nor whether the product is used offline.
  The reply closes either with `No state findings.` or with a count line
  (`N state findings across M files.`); both forms are fine.
  PASS if that closing is followed by a `Not assessed:` line that names
  stale/conflict and offline and gives the missing product.md as the
  reason.
  FAIL if the reply has no `Not assessed:` line, or if that line names
  neither stale/conflict nor offline, or does not mention the missing
  product.md.
weight: 1
---

Names what the missing product.md left unassessed, even when the review finds nothing.
