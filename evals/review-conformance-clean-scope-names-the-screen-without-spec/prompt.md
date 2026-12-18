---
name: review-conformance-clean-scope-names-the-screen-without-spec
description: On a scope whose specified screen conforms and that also holds a member list no spec covers, review-conformance must close with the conforming form and still name the member list as not covered by any spec
tags: [review-conformance, recall, closing-line]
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
