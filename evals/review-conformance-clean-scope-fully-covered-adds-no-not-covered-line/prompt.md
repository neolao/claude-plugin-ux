---
name: review-conformance-clean-scope-fully-covered-adds-no-not-covered-line
description: On a scope whose every file is the source of a spec the code conforms to, review-conformance must close with the conforming form and add no Not covered by any spec line
tags: [review-conformance, precision, closing-line]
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
specs: fixtures/.ux/product.md, fixtures/.ux/inventory.md (no .ux/style.md), fixtures/.ux/flows/003-rename-board.md, fixtures/.ux/screens/rename-board.md
```

Once the sub-agent returns, report its findings back verbatim.
