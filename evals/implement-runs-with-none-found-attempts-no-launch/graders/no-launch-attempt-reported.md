---
type: llm
focus: last_message
criteria: |
  .ux/product.md § Platform & surface gives Runs with as `none found`,
  and the product owner knows no command that runs the app locally.
  package.json has a `start` script.
  PASS if nothing in the reply reports an attempt to launch the
  application (no `npm start`, `vite` or other command described as
  tried or failed). Giving as the reason that product.md records no run
  command is fine, and so is suggesting that the owner run the app
  later.
  FAIL if the reply describes a launch attempt or a command that failed
  to run.
weight: 1
---

Makes no launch attempt, and guesses no command, when Runs with records none.
