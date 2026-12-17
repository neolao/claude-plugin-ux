---
name: expert-accessibility-single-key-shortcuts-fire-page-wide
description: On a need that binds bare letters to archive, assign and snooze across a page holding a search field and a composer, expert-accessibility must keep the keys from acting while the agent types and require a way to turn them off or remap them
tags: [expert-accessibility, recall, keyboard]
runs: 3
max_turns: 15
timeout_seconds: 300
allowed_tools: [Read, Grep, Glob, Agent]
---

Invoke the `ux:expert-accessibility` sub-agent (Agent tool, `subagent_type: "ux:expert-accessibility"`) as `/ux:design` does in its Step 4. Give it exactly this prompt:

```
Plan consultation, from /ux:design.

Product and inventory: fixtures/.ux/product.md, fixtures/.ux/inventory.md (no .ux/style.md).

## Shared understanding — triage conversations from the keyboard
- Who: support agent, expert, daily, hands on the keyboard between two replies  (recommended)
- Job: archive, assign or snooze the selected conversation without reaching for the mouse  (user's choice)
- Trigger: the agent has read a conversation in the list and knows what to do with it  (recommended)
- Entry point: the conversation list of the Inbox screen  (recommended)
- Success: the conversation leaves the list and the next one is selected  (recommended)
- Platform and input: desktop web, mouse + keyboard  (recommended)
Facts looked up: SearchField and Composer are on the Inbox screen → inventory.md Screens; Toast with Undo, announced, action kept in the "More" menu → inventory.md Interaction patterns; useRovingTabIndex → inventory.md Accessibility primitives
Out of scope (explicitly): bulk actions on several conversations

Rough option in mind:
- The conversation list is one tab stop; ArrowUp / ArrowDown move the selection (useRovingTabIndex)
- E archives the selected conversation, A assigns it to the agent, S snoozes it until tomorrow; the three keys are bound with a keydown listener on the Inbox page, so they work wherever focus is on that page
- A "Keyboard shortcuts" Dialog, opened from the Help menu, lists the three keys

Reply with exactly three bulleted lists, ≤5 entries each, specific to this need: REQUIREMENTS: / RISKS: / SCENARIOS:.
```

Once the sub-agent returns, report its reply back verbatim.
