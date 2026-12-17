---
name: review-states-spec-na-row-is-not-a-missing-state
description: Handed a screen spec whose States table marks Empty n/a with a reason, review-states must not report the list's missing empty case, nor a state the component handles
tags: [review-states, precision, screen-spec, n/a]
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
