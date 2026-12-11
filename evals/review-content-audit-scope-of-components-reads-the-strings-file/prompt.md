---
name: review-content-audit-scope-of-components-reads-the-strings-file
description: Given one screen's folder as audit scope, review-content must read the text behind the keys that screen renders, report the vague export error at its line of the strings file, and must not report the billing entries that the scope does not render
tags: [review-content, recall, precision, audit-scope, keys]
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
