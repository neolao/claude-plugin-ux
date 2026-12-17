---
name: review-accessibility-no-ux-mobile-code-sets-the-44-px-target
description: With no .ux/ directory and React Native code, review-accessibility must report the 28-point actions as under the mobile target size, write no block about their names, and close with the count line followed by the Not assessed line naming the missing product.md and the mobile platform
tags: [review-accessibility, recall, precision, no-ux, closing-line]
runs: 3
max_turns: 15
timeout_seconds: 300
allowed_tools: [Read, Grep, Glob, Agent]
---

Invoke the `ux:review-accessibility` sub-agent (Agent tool, `subagent_type: "ux:review-accessibility"`) to review `fixtures/` in this case directory. Give it exactly this prompt:

```
mode: audit
scope: fixtures/src/
exclusions: none
specs: none (the project has no .ux/ directory — no product.md, no inventory.md, no style.md, no .ux/screens/*.md)
```

Once the sub-agent returns, report its findings back verbatim.
