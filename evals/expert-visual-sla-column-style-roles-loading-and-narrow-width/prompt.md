---
name: expert-visual-sla-column-style-roles-loading-and-narrow-width
description: Consulted by /ux:design on an SLA column for a helpdesk queue with an adopted light and dark style.md, expert-visual must add a Badge tone instead of a custom pill, take the warning role with its dark value, keep the row height while loading, say which columns give way at 1280 px, hold the banner to style.md Motion, and must prescribe neither the SLA wording, nor a failure state, nor how the theme setting is read
tags: [expert-visual, recall, precision, web, plan-consultation, style]
runs: 3
max_turns: 15
timeout_seconds: 300
allowed_tools: [Read, Grep, Glob, Agent]
---

Invoke the `ux:expert-visual` sub-agent (Agent tool, `subagent_type: "ux:expert-visual"`) as `/ux:design` does in its Step 4. Give it exactly this prompt:

```
Plan consultation, from /ux:design.

Product, inventory and style: fixtures/.ux/product.md, fixtures/.ux/inventory.md, fixtures/.ux/style.md (no .ux/flows/ yet).

## Shared understanding — see which tickets are about to miss their SLA from the queue
- Who: support agent, expert, all day, working the queue top to bottom  (recommended)
- Job: see in the queue which open tickets are close to their response deadline, so that they are answered before it passes  (user's choice)
- Trigger: the agent opens the Queue, as every morning  (recommended)
- Success: the tickets close to their deadline stand out in the queue, and the agent sees how many have already passed it  (recommended)
- Data and states: 50 to 200 open tickets; the SLA of each ticket comes from a second request, after the queue has loaded; it can fail  (user's choice)
- Platform and input: web, 1280 px laptops and 1920 px monitors, mouse + keyboard; light and dark theme  (recommended)
Facts looked up: DataTable, Badge, Banner → inventory.md Reusable components; light and dark tokens, theme follows the OS setting → inventory.md Design tokens; compact density, Motion, Status & feedback → style.md
Out of scope (explicitly): changing the SLA rules themselves

Rough option in mind:
- A new "SLA" column, last in the Queue's DataTable, after subject, requester, company, priority, assignee, status and updated
- Each SLA cell is a custom pill: a span with background #f59e0b, white text, 12 px radius, showing "Breaches in 2h" or "Breached"; the pill is defined in Queue.module.css
- While a ticket's SLA is loading, its cell shows a 24 px spinner, and the row grows from 32 px to 40 px until the SLA arrives
- Every column keeps a fixed width (subject 360 px, the others 140 to 160 px, 1500 px in all); on the 1280 px laptop the page scrolls sideways
- Above the table, a banner with the count of breached tickets slides down over 600 ms once the SLAs are in, pushing the table down
- When the SLA request fails, the column stays empty

Reply with exactly three bulleted lists, ≤5 entries each, specific to this need: REQUIREMENTS: / RISKS: / SCENARIOS:.
```

Once the sub-agent returns, report its reply back verbatim.
