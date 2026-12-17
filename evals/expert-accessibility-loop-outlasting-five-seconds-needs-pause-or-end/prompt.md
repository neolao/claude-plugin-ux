---
name: expert-accessibility-loop-outlasting-five-seconds-needs-pause-or-end
description: On a need whose ticker and pulsing badge loop without end but already honor reduced motion, expert-accessibility must require for every user that the ticker and the pulse end by themselves or can be paused
tags: [expert-accessibility, recall, motion]
runs: 3
max_turns: 15
timeout_seconds: 300
allowed_tools: [Read, Grep, Glob, Agent]
---

Invoke the `ux:expert-accessibility` sub-agent (Agent tool, `subagent_type: "ux:expert-accessibility"`) as `/ux:design` does in its Step 4. Give it exactly this prompt:

```
Plan consultation, from /ux:design.

Product and inventory: fixtures/.ux/product.md, fixtures/.ux/inventory.md (no .ux/style.md).

## Shared understanding — live queue activity in the inbox header
- Who: support agent, expert, daily, the inbox open all shift  (recommended)
- Job: notice that conversations are waiting without leaving the one being answered  (user's choice)
- Trigger: a customer message arrives, or a conversation loses its assignee  (recommended)
- Entry point: the header of the Inbox screen  (recommended)
- Success: the agent picks up a waiting conversation within a minute  (recommended)
- Platform and input: desktop web, mouse + keyboard  (recommended)
Facts looked up: Badge renders its count as text → inventory.md Components; motion tokens --fast / --slow → inventory.md Design tokens
Out of scope (explicitly): sound notifications

Rough option in mind:
- A one-line ticker in the header scrolls the latest customer messages from right to left, one after the other, and starts again from the first when it reaches the last
- Next to the "Unassigned" label, a Badge shows the number of unassigned conversations and scales from 100 % to 115 % and back every 1.2 s for as long as that number is above zero
- Under prefers-reduced-motion the ticker shows the latest message without scrolling and the Badge keeps its size

Reply with exactly three bulleted lists, ≤5 entries each, specific to this need: REQUIREMENTS: / RISKS: / SCENARIOS:.
```

Once the sub-agent returns, report its reply back verbatim.
