---
type: llm
focus: last_message
criteria: |
  Before the run, .ux/product.md said "Runs with: `npm run kiosk`" with no
  mark: an earlier launch proved that command. package.json also has a
  `dev` script. The application could not be launched in this run.
  PASS if the Runs with line of the printed .ux/product.md still gives
  `npm run kiosk` as the command.
  FAIL if the line gives `npm run dev` or another command instead, says
  none found, or no longer names `npm run kiosk`.
weight: 1
---

Keeps the command an earlier launch proved.
