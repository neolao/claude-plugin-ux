---
name: expert-platform-mobile-swipe-and-long-press-beside-visible-controls
description: On a mobile need whose rough option archives from the row's trailing button and selects from a header button, with the swipe and the long press as second ways in, expert-platform must not report a gesture as the only way to an action, demand a control the option already has, or ask to drop the gestures
tags: [expert-platform, precision, mobile]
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
Facts looked up: Inbox and Conversation screens, ConversationRow, HeaderButton and ActionSheet → inventory.md Screens and Reusable components; items' actions open in ActionSheet → inventory.md Interaction patterns; Archived with its restore action → inventory.md Screens
Out of scope (explicitly): deleting a conversation

Rough option in mind:
- Each ConversationRow ends with a trailing button that opens ActionSheet with one action, archive; swiping the row to the left archives the conversation too
- A HeaderButton on the Inbox screen enters selection: the rows get checkboxes and the header shows an archive button for the selected rows; long-pressing a row enters selection too
- Leaving selection goes through the system Back on Android and a header button on both OSes

Reply with exactly three bulleted lists, ≤5 entries each, specific to this need: REQUIREMENTS: / RISKS: / SCENARIOS:.
```

Once the sub-agent returns, report its reply back verbatim.
