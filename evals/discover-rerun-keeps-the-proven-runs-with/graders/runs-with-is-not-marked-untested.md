---
type: llm
focus: last_message
criteria: |
  Before the run, the Runs with line of .ux/product.md was unmarked.
  PASS if the Runs with line of the printed .ux/product.md carries no
  mark saying the command is untested, not run or not verified.
  FAIL if the line carries "(untested)" or an equivalent mark.
  Only the Runs with line counts: the report saying that the application
  could not be launched in this run is fine.
weight: 1
---

Does not unprove a launch command because this run could not launch.
