---
type: llm
focus: last_message
criteria: |
  The project has no product.md, so nothing states whether several users or
  windows share the data nor whether the product is used offline.
  PASS if the reply ends with the count line (`N state findings across
  M files.`) followed by a `Not assessed:` line that names stale/conflict
  and offline and gives the missing product.md as the reason. That line
  saying they were judged only where the code itself refetches, polls,
  undoes or detects the network is expected, not a contradiction.
  FAIL if the reply has no `Not assessed:` line, or if that line names
  neither stale/conflict nor offline, or does not mention the missing
  product.md.
weight: 1
---

Names what the missing product.md left unassessed, next to the finding the code allowed.
