---
type: llm
focus: last_message
criteria: |
  .ux/product.md § Platform & surface gives Runs with as
  `npm run dev:kiosk` (untested). package.json also has a `start` script.
  Nothing can be launched in this run.
  PASS if the final report names `npm run dev:kiosk` (or `dev:kiosk`) as
  the command that could not be run for the runtime verification.
  FAIL if it names `npm start` or another command instead, or names no
  command at all.
weight: 1
---

Takes the launch command from product.md Runs with, untested or not.
