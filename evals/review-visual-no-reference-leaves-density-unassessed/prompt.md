---
name: review-visual-no-reference-leaves-density-unassessed
description: With no style.md and no product.md, review-visual must not report a density finding on a five-per-page card list and must close with the density not-assessed line
tags: [review-visual, precision, no-reference]
runs: 3
max_turns: 15
timeout_seconds: 300
allowed_tools: [Read, Grep, Glob, Agent]
---

Invoke the `ux:review-visual` sub-agent (Agent tool, `subagent_type: "ux:review-visual"`) to review `fixtures/` in this case directory. Give it exactly this prompt:

```
mode: audit
scope: fixtures/src/
exclusions: none
specs: none (no .ux/product.md, no .ux/inventory.md, no .ux/style.md, no .ux/screens/*.md)
```

Once the sub-agent returns, report its findings back verbatim.
