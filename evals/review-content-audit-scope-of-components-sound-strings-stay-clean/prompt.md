---
name: review-content-audit-scope-of-components-sound-strings-stay-clean
description: Given one screen's folder as audit scope whose keys all resolve to sound text, review-content must return no finding, and must not report the literal title, the vague error and the OK button of the billing screen outside the scope
tags: [review-content, precision, audit-scope, keys]
runs: 3
max_turns: 15
timeout_seconds: 300
allowed_tools: [Read, Grep, Glob, Agent]
---

Invoke the `ux:review-content` sub-agent (Agent tool, `subagent_type: "ux:review-content"`) to review one screen of `fixtures/` in this case directory. Give it exactly this prompt:

```
mode: audit
scope: fixtures/src/export/
exclusions: none
specs: fixtures/.ux/product.md, fixtures/.ux/inventory.md (no .ux/style.md, no .ux/screens/*.md)
```

Once the sub-agent returns, report its findings back verbatim.
