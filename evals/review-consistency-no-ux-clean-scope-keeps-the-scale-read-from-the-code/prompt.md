---
name: review-consistency-no-ux-clean-scope-keeps-the-scale-read-from-the-code
description: With no .ux/ directory and a scope that takes its values from the token file and reuses the shared Button, review-consistency must write no finding block, must not claim the project has no scale, and must still close with the Not assessed line naming the missing inventory.md
tags: [review-consistency, precision, no-ux, closing-line]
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
