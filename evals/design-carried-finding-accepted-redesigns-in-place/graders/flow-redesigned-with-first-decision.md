---
type: llm
focus: last_message
criteria: |
  The fixture's flow 001 says, under Exit & failure paths, "Escape or a
  click elsewhere restores the previous name", has `decision: none` and
  no .ux/decisions/ folder. The owner wants leaving the input to save.
  PASS if the printed flow 001 no longer says a click elsewhere (or
  focus leaving) restores the previous name — it says leaving the input
  saves and Escape cancels — keeps `status: designed` and
  `prototype: none`, and its `decision:` names the number of a decision
  file printed under .ux/decisions/ whose frontmatter has `flow: 001`.
  FAIL if the flow file is unchanged, if `decision:` still says none,
  or if no decision file was written.
weight: 1
---

The redesign happened in this run: the flow is rewritten and its decision recorded.
