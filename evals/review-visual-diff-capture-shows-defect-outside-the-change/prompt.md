---
name: review-visual-diff-capture-shows-defect-outside-the-change
description: In diff mode with a capture of the whole screen, review-visual must not report the banner cut at the right edge, which comes from a rule the change does not touch, nor the member card that wraps its content
tags: [review-visual, recall, precision, diff-mode, captures]
runs: 3
max_turns: 15
timeout_seconds: 300
allowed_tools: [Read, Grep, Glob, Agent]
---

Invoke the `ux:review-visual` sub-agent (Agent tool, `subagent_type: "ux:review-visual"`) to review the change described by `fixtures/change.diff` in this case directory. Give it exactly this prompt:

```
mode: diff
diff: fixtures/change.diff (files are the post-change versions under fixtures/)
exclusions: none
specs: fixtures/.ux/product.md, fixtures/.ux/inventory.md (no .ux/style.md, no .ux/screens/*.md)
captures: fixtures/.ux/captures/012-team-members/
```

Once the sub-agent returns, report its findings back verbatim.
