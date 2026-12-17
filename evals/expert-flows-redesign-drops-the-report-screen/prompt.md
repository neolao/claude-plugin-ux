---
name: expert-flows-redesign-drops-the-report-screen
description: On a redesign of an implemented four-step import flow expert-flows must keep the untouched steps as they are, say which steps change, and name the Import report screen that no step reaches any more
tags: [expert-flows, recall, redesign, desktop]
runs: 3
max_turns: 15
timeout_seconds: 300
allowed_tools: [Read, Grep, Glob, Agent]
---

Invoke the `ux:expert-flows` sub-agent (Agent tool, `subagent_type: "ux:expert-flows"`) as `/ux:design` does in its Step 4 on a redesign. Give it exactly this prompt:

```
Plan consultation, from /ux:design.

Product and inventory: fixtures/.ux/product.md, fixtures/.ux/inventory.md (no .ux/style.md).

Existing specs the need touches — redesign of flow 002: fixtures/.ux/flows/002-import-fixture-list.md and its screens fixtures/.ux/screens/import-dialog.md, fixtures/.ux/screens/import-report.md.

## Shared understanding — redesign 002, import the venue's fixture list
- Who: show designer, expert, daily, at the venue under time pressure  (recommended)
- Job: import the venue's fixture list into the show so that patching starts from real data  (user's choice)
- What is wrong: nine venue files in ten have every column recognised, so the column step is a stop where the designer only clicks Next; and the Import report is one more window to close before patching can start  (user's choice)
- Trigger and entry point: unchanged from the flow  (recommended)
- Success: the imported fixtures show in the Patch view  (recommended)
- Reversibility: unchanged from the flow  (user's choice)
- Platform and input: desktop (Electron, macOS and Windows), mouse + keyboard  (recommended)
Facts looked up: the four steps and the exit paths → .ux/flows/002-import-fixture-list.md; Wizard, Toast → inventory.md Reusable components; Edit > Undo, one level per user action → inventory.md Interaction patterns
Out of scope (explicitly): the CSV format itself

Rough option in mind:
- The column step is shown only when a column of the file is not recognised; otherwise the Wizard goes from the file straight to the rows
- The Import report window is gone: when the import ends the Wizard closes on the Patch view, and a toast gives the counts of fixtures added and rows skipped

Reply with exactly three bulleted lists, ≤5 entries each, specific to this need: REQUIREMENTS: / RISKS: / SCENARIOS:.
```

Once the sub-agent returns, report its reply back verbatim.
