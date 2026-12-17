---
name: expert-states-save-one-user-one-window-online-only
description: On a save form in a web tool that product.md gives to one user in one browser window, online only, expert-states must keep the typed values when the save fails and prevent a second submission, and must require neither conflict detection nor an offline state
tags: [expert-states, precision, recall, web, product-facts]
runs: 3
max_turns: 15
timeout_seconds: 300
allowed_tools: [Read, Grep, Glob, Agent]
---

Invoke the `ux:expert-states` sub-agent (Agent tool, `subagent_type: "ux:expert-states"`) as `/ux:design` does in its Step 4. Give it exactly this prompt:

```
Plan consultation, from /ux:design.

Product and inventory: fixtures/.ux/product.md, fixtures/.ux/inventory.md (no .ux/style.md, no .ux/flows/ yet).

## Shared understanding — correct a client's billing details
- Who: translator, expert, weekly, at the home office desk on a wired network  (recommended)
- Job: correct a client's billing details so that the next invoice goes out right  (user's choice)
- Trigger: a client announces a new billing address or a new rate; the user opens the client's page  (recommended)
- Success: the client page shows the corrected details and the next invoice uses them  (recommended)
- Data and states: one client's details are loaded when the page opens and written by Save; the account's clients are the translator's alone  (user's choice)
- Platform and input: web, laptop browser, mouse + keyboard  (recommended)
Facts looked up: Form variants, Toast → inventory.md Reusable components; validation on blur, success toast → inventory.md Interaction patterns; one translator per account, one browser window, online only → product.md Users and Constraints
Out of scope (explicitly): creating and deleting clients

Rough option in mind:
- The client page gets an Edit button; it turns the details into a Form (name, billing address, VAT number, rate) with Save and Cancel
- Save sends the form's values to the server as they are; the form stays enabled while the request runs
- When the request fails, the form closes, the page shows the details as they were and an error toast appears
- When the request succeeds, the form closes and the page shows the new details

Reply with exactly three bulleted lists, ≤5 entries each, specific to this need: REQUIREMENTS: / RISKS: / SCENARIOS:.
```

Once the sub-agent returns, report its reply back verbatim.
