---
name: expert-accessibility-one-shot-motion-and-spinner-need-no-pause
description: On a need whose animations play once and already honor reduced motion, with a spinner while the list loads, expert-accessibility must demand no pause control and no time limit for the bump, the slide-in or the spinner
tags: [expert-accessibility, precision, motion]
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
Facts looked up: Badge renders its count as text → inventory.md Components; Spinner has role="status" and the name "Loading" → inventory.md Components; motion tokens --fast / --slow → inventory.md Design tokens
Out of scope (explicitly): sound notifications

Rough option in mind:
- Next to the "Unassigned" label, a Badge shows the number of unassigned conversations; when the number changes the Badge scales to 115 % and back once, over 300 ms (--slow), then stays still
- A conversation that arrives slides into the top of the list once, over 150 ms (--fast)
- Under prefers-reduced-motion the Badge keeps its size and the row appears in place
- While the conversation list loads, the inventory's Spinner turns in the list area until the data is there

Reply with exactly three bulleted lists, ≤5 entries each, specific to this need: REQUIREMENTS: / RISKS: / SCENARIOS:.
```

Once the sub-agent returns, report its reply back verbatim.
