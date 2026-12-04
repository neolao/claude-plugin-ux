---
name: expert-visual-need-consultation-delivers-the-layout-section
description: Consulted by /ux:design on a new delays screen, expert-visual must give the screen's regions in reading order, name the reused DataTable, and say what the layout does at the narrowest width
tags: [expert-visual, recall, plan-consultation, web]
runs: 3
max_turns: 15
timeout_seconds: 300
allowed_tools: [Read, Grep, Glob, Agent]
---

Invoke the `ux:expert-visual` sub-agent (Agent tool, `subagent_type: "ux:expert-visual"`) as `/ux:design` does in its Step 4. Give it exactly this prompt:

```
Plan consultation, from /ux:design.

Product and inventory: fixtures/.ux/product.md, fixtures/.ux/inventory.md (no .ux/style.md, no .ux/flows/ yet).

## Shared understanding — the week's delays per driver
- Who: fleet manager, occasional, weekly, a few minutes at the desk  (recommended)
- Job: see which drivers were late this week and on which shipments, so that the Monday call starts from facts  (user's choice)
- Trigger: a "Delays" entry in the main navigation, next to Drivers  (recommended)
- Success: the manager reads the week's total, the drivers ranked by late shipments, and opens one driver's late shipments  (recommended)
- Data and states: one request per week shown; previous and next week reachable; a week can have no delay  (user's choice)
- Platform and input: web, 1440 px and wider monitors, mouse + keyboard; the manager also opens it in a half-width window next to the mail  (user's choice)
Facts looked up: DataTable, Button → inventory.md Reusable components; no tokens → inventory.md Design tokens and Known gaps; fleet manager weekly → product.md Users
Out of scope (explicitly): exporting the delays, editing a shipment

Rough option in mind:
- A new /delays page: a week switcher, the week's total of late shipments, and a table of drivers with their late count; clicking a driver shows that driver's late shipments

Reply with exactly three bulleted lists, ≤5 entries each, specific to this need: REQUIREMENTS: / RISKS: / SCENARIOS:.
```

Once the sub-agent returns, report its reply back verbatim.
