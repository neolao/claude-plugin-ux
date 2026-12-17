---
name: review-states-spec-real-row-without-code-is-reported
description: Handed a screen spec whose States table keeps Empty as a real row, review-states must report the list rendered without an empty case, and must not report a state the component handles
tags: [review-states, recall, precision, screen-spec]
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
specs: fixtures/.ux/product.md, fixtures/.ux/inventory.md (no .ux/style.md), fixtures/.ux/screens/workspace-list.md (status: implemented)
```

Once the sub-agent returns, report its findings back verbatim.
