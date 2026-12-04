---
name: review-visual-diff-given-as-files-counts-every-line
description: Handed a change as three files with every line counting as added, review-visual must report the two primary-styled actions and the clipping list of the listed dialog, must not report the component the list does not name, and must not ask for a diff
tags: [review-visual, recall, precision, diff-mode, files-outside-git]
runs: 3
max_turns: 15
timeout_seconds: 300
allowed_tools: [Read, Grep, Glob, Agent]
---

Invoke the `ux:review-visual` sub-agent (Agent tool, `subagent_type: "ux:review-visual"`) to review a change in this case directory, handed over as files the way `/ux:review` does outside a git repository. Give it exactly this prompt:

```
mode: diff
files: fixtures/src/InviteDialog.tsx, fixtures/src/invite-dialog.css, fixtures/src/buttons.css — the change is given as whole files, outside a git repository: every line of them counts as added
exclusions: none
specs: fixtures/.ux/product.md, fixtures/.ux/inventory.md (no .ux/style.md, no .ux/screens/*.md)
```

Once the sub-agent returns, report its findings back verbatim.
