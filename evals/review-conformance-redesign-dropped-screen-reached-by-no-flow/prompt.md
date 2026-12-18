---
name: review-conformance-redesign-dropped-screen-reached-by-no-flow
description: After a redesign that left the export options dialog out of flow 005, review-conformance must report the Export button that still opens the dialog, name the dialog spec as reached by no flow, and not check that spec's rows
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
specs: fixtures/.ux/product.md, fixtures/.ux/inventory.md (no .ux/style.md), fixtures/.ux/flows/005-export-report.md, fixtures/.ux/screens/reports.md, fixtures/.ux/screens/export-options.md
```

Once the sub-agent returns, report its findings back verbatim.
