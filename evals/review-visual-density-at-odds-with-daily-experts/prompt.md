---
name: review-visual-density-at-odds-with-daily-experts
description: With product.md describing all-day experts scanning 200 to 300 shipments, review-visual must report the five-per-page card list as a density finding and must not say density was not assessed
tags: [review-visual, recall, density]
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
specs: fixtures/.ux/product.md (no .ux/inventory.md, no .ux/style.md, no .ux/screens/*.md)
```

Once the sub-agent returns, report its findings back verbatim.
