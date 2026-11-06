---
name: review-consistency-no-scale-reports-departures-from-siblings
description: With neither a token file nor style.md, review-consistency must report only the value that departs from what the sibling components use, the local copy of Dialog and the confirm dialog where the project undoes from a toast, name the absence of a scale in the closing line, and leave the shared values, the vendored stylesheet and other reviewers' gaps alone
tags: [review-consistency, recall, precision, no-scale]
runs: 3
max_turns: 15
timeout_seconds: 300
allowed_tools: [Read, Grep, Glob, Agent]
---

Invoke the `ux:review-consistency` sub-agent (Agent tool, `subagent_type: "ux:review-consistency"`) to review `fixtures/` in this case directory. Give it exactly this prompt:

```
mode: audit
scope: fixtures/src/
exclusions: none
specs: fixtures/.ux/product.md, fixtures/.ux/inventory.md (no .ux/style.md, no .ux/screens/*.md)
```

Once the sub-agent returns, report its findings back verbatim.
