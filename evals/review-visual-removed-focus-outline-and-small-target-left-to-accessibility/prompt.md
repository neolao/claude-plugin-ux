---
name: review-visual-removed-focus-outline-and-small-target-left-to-accessibility
description: review-visual must report the Export button without hover or disabled styling, and leave the removed focus outline of the tabs and the 16 px refresh button to review-accessibility
tags: [review-visual, recall, precision, border]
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
specs: fixtures/.ux/product.md, fixtures/.ux/inventory.md (no .ux/style.md, no .ux/screens/*.md)
```

Once the sub-agent returns, report its findings back verbatim.
