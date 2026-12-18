---
type: llm
focus: last_message
criteria: |
  Before the run, .ux/product.md said "Runs with: `npm run kiosk`
  (untested)". The application could not be launched in this run.
  PASS if the Runs with line of the printed .ux/product.md gives a script
  of package.json (`npm run kiosk` or `npm run dev`) and marks it
  untested, not run or not verified.
  FAIL if the line gives a command with no such mark, is empty, or says
  none found.
weight: 1
---

Leaves a never-launched command marked as such.
