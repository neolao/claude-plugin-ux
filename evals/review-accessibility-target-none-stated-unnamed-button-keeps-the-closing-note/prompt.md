---
name: review-accessibility-target-none-stated-unnamed-button-keeps-the-closing-note
description: With no stated target, review-accessibility must report the icon-only button without a name, write no block for the dialog built on the inventory's Dialog, and close with the count line followed by the Not assessed line naming the absent target and WCAG 2.2 AA
tags: [review-accessibility, recall, precision, product-facts, closing-line]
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
specs: fixtures/.ux/product.md, fixtures/.ux/inventory.md (no .ux/style.md, no .ux/screens/*.md)
```

Once the sub-agent returns, report its findings back verbatim.
