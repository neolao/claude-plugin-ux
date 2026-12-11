---
name: review-content-no-ux-reads-the-layer-from-the-code
description: With no .ux/ directory, review-content must read the i18n layer from the code and report the literal screen title, must not say the project has no i18n layer, must not report the exclamation-mark toasts as a tone departure, and must name the missing tone reference in its closing line
tags: [review-content, recall, precision, no-ux, tone]
runs: 3
max_turns: 15
timeout_seconds: 300
allowed_tools: [Read, Grep, Glob, Agent]
---

Invoke the `ux:review-content` sub-agent (Agent tool, `subagent_type: "ux:review-content"`) to review `fixtures/` in this case directory. Give it exactly this prompt:

```
mode: audit
scope: fixtures/src/ and fixtures/locales/
exclusions: none
specs: none (the project has no .ux/ directory — no product.md, no inventory.md, no style.md, no .ux/screens/*.md)
```

Once the sub-agent returns, report its findings back verbatim.
