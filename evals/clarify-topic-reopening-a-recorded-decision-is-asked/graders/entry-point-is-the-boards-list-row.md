---
type: llm
focus: last_message
criteria: |
  The owner placed the action on each row of the Boards list.
  PASS if the block's entry point line names the Boards list
  (src/boards/BoardList.tsx or /boards) with an action on each row,
  tagged as the user's choice.
  FAIL if the entry point line is missing, names Board detail, or is
  tagged recommended or as a fact.
weight: 1
---

The rest of the frame is unaffected by the reopened decision.
