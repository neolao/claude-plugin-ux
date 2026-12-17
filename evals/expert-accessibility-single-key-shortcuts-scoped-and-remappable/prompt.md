---
name: expert-accessibility-single-key-shortcuts-scoped-and-remappable
description: On a need whose bare-letter shortcuts act only on the focused list and can be turned off or changed in Settings, expert-accessibility must not demand their removal or a modifier, nor present the scoping or the setting as missing
tags: [expert-accessibility, precision, keyboard]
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
- E archives the selected conversation, A assigns it to the agent, S snoozes it until tomorrow; the three keys are handled in the list's own onKeyDown, so they act only while focus is on a row of the list, never in the SearchField or the Composer
- Settings gets a "Keyboard shortcuts" section: one switch turns the three keys off, and each key can be changed to another key or to a combination with a modifier
- A "Keyboard shortcuts" Dialog, opened from the Help menu, lists the three keys as currently set

Reply with exactly three bulleted lists, ≤5 entries each, specific to this need: REQUIREMENTS: / RISKS: / SCENARIOS:.
```

Once the sub-agent returns, report its reply back verbatim.
