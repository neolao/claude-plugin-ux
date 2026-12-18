---
name: review-consistency-no-ux-reads-tokens-and-components-from-the-code
description: With no .ux/ directory, review-consistency must read the token file and the shared Button from the code, report the literal background, the off-scale padding and the local small button against those paths, leave the confirm dialog alone, and close with the Not assessed line naming the missing inventory.md
tags: [review-consistency, recall, precision, no-ux, closing-line]
runs: 3
max_turns: 15
timeout_seconds: 300
allowed_tools: [Read, Grep, Glob, Agent]
---

Invoke the `ux:review-consistency` sub-agent (Agent tool, `subagent_type: "ux:review-consistency"`) to review `fixtures/` in this case directory. Give it exactly this prompt:

```
mode: audit
scope: fixtures/src/
exclusions: none
specs: none (the project has no .ux/ directory — no product.md, no inventory.md, no style.md, no .ux/screens/*.md)
```

Once the sub-agent returns, report its findings back verbatim.
