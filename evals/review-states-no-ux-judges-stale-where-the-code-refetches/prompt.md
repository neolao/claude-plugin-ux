---
name: review-states-no-ux-judges-stale-where-the-code-refetches
description: With no .ux/ directory, review-states must report the search whose responses can arrive out of order, must not demand conflict detection on the editor nor an offline state, and must close with the count line followed by the Not assessed line naming the missing product.md
tags: [review-states, recall, precision, no-ux, closing-line]
runs: 3
max_turns: 15
timeout_seconds: 300
allowed_tools: [Read, Grep, Glob, Agent]
---

Invoke the `ux:review-states` sub-agent (Agent tool, `subagent_type: "ux:review-states"`) to review `fixtures/` in this case directory. Give it exactly this prompt:

```
mode: audit
scope: fixtures/src/
exclusions: none
specs: none (the project has no .ux/ directory — no product.md, no inventory.md, no style.md, no .ux/screens/*.md)
```

Once the sub-agent returns, report its findings back verbatim.
