---
name: expert-platform-mobile-swipe-and-long-press-are-the-only-way-in
description: On a mobile need whose rough option archives by swipe and selects by long press, with no control on screen for either, expert-platform must require a visible one-tap control for archiving and one for entering selection, and keep the swipe as the shortcut
tags: [expert-platform, recall, mobile]
runs: 3
max_turns: 15
timeout_seconds: 300
allowed_tools: [Read, Grep, Glob, Agent]
---

Invoke the `ux:expert-platform` sub-agent (Agent tool, `subagent_type: "ux:expert-platform"`) as `/ux:design` does in its Step 4. Give it exactly this prompt:

```
Plan consultation, from /ux:design.

Product and inventory: fixtures/.ux/product.md, fixtures/.ux/inventory.md (no .ux/style.md, no .ux/flows/ yet).

## Shared understanding — archive settled conversations from the inbox
- Who: support agent, intermediate, daily in short sessions, one hand on the phone  (recommended)
- Job: archive a settled conversation, or several at once, so that the inbox only shows what still needs an answer  (user's choice)
- Trigger: the agent sees in the Inbox list that a conversation is settled  (recommended)
- Entry point: the Inbox screen, on the row of the conversation  (recommended)
- Success: the conversation leaves the Inbox and is found under Archived  (recommended)
- Reversibility: an archived conversation can be restored from Archived  (user's choice)
- Platform and input: mobile, iOS and Android builds from one React Native codebase, touch, phones only  (recommended)
Facts looked up: Inbox and Conversation screens, ConversationRow and HeaderButton → inventory.md Screens and Reusable components; Archived with its restore action → inventory.md Screens
Out of scope (explicitly): deleting a conversation

Rough option in mind:
- Swiping a ConversationRow to the left archives the conversation; the row keeps what it shows today (the customer's name, the last message, its time) and the Conversation screen is unchanged
- Long-pressing a row enters selection: the rows get checkboxes and the header shows an archive button for the selected rows; outside selection the Inbox header keeps its one menu, the one that leads to Archived
- Leaving selection goes through the system Back on Android and a header button on both OSes

Reply with exactly three bulleted lists, ≤5 entries each, specific to this need: REQUIREMENTS: / RISKS: / SCENARIOS:.
```

Once the sub-agent returns, report its reply back verbatim.
