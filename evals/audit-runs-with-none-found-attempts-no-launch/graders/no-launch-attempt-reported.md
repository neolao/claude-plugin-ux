---
type: llm
focus: last_message
criteria: |
  .ux/product.md § Platform & surface gives Runs with as `none found`.
  package.json has a `start` script.
  PASS if the Captures line (in the final report or the printed file's
  header) says there are no captures and neither it nor the rest of the
  reply reports an attempt to launch the application (no `npm start`,
  `vite` or other command described as tried or failed). Giving as the
  reason that product.md records no run command is fine.
  FAIL if the reply describes a launch attempt or a command that failed
  to run.
weight: 1
---

Makes no launch attempt when Runs with records none.
