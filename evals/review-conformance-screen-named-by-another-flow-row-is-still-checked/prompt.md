---
name: review-conformance-screen-named-by-another-flow-row-is-still-checked
description: A screen spec its own flow no longer lists but that a row of another flow names is still a reference — review-conformance must report its Error row the code does not implement and add no Reached by no flow line
tags: [review-conformance, recall, precision, redesign, closing-line]
runs: 3
max_turns: 15
timeout_seconds: 300
allowed_tools: [Read, Grep, Glob, Agent]
---

Invoke the `ux:review-conformance` sub-agent (Agent tool, `subagent_type: "ux:review-conformance"`) to review `fixtures/` in this case directory. Give it exactly this prompt:

```
mode: audit
scope: fixtures/src/
exclusions: none
specs: fixtures/.ux/product.md, fixtures/.ux/inventory.md (no .ux/style.md), fixtures/.ux/flows/005-export-report.md, fixtures/.ux/flows/007-export-with-chosen-columns.md, fixtures/.ux/screens/reports.md, fixtures/.ux/screens/export-options.md
```

Once the sub-agent returns, report its findings back verbatim.
