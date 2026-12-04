---
name: review-conformance-diff-given-as-files-sound-files-stay-clean
description: Handed a conforming board header as one file with every line counting as added, review-conformance must report no divergence on it and close with its closing line, without asking for a diff
tags: [review-conformance, precision, diff-mode, files-outside-git]
runs: 3
max_turns: 15
timeout_seconds: 300
allowed_tools: [Read, Grep, Glob, Agent]
---

Invoke the `ux:review-conformance` sub-agent (Agent tool, `subagent_type: "ux:review-conformance"`) to review a change in this case directory, handed over as files the way `/ux:review` does outside a git repository. Give it exactly this prompt:

```
mode: diff
files: fixtures/src/BoardHeader.tsx — the change is given as whole files, outside a git repository: every line of them counts as added
exclusions: none
specs: fixtures/.ux/product.md, fixtures/.ux/inventory.md (no .ux/style.md), fixtures/.ux/flows/002-rename-board.md, fixtures/.ux/screens/board-header.md
```

Once the sub-agent returns, report its findings back verbatim.
