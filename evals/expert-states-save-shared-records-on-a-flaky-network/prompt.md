---
name: expert-states-save-shared-records-on-a-flaky-network
description: On a save form in a web tool that product.md gives to several project managers editing the same clients on a connection that drops, expert-states must have a change made by a colleague detected before it is overwritten and must say what the form does without network
tags: [expert-states, recall, web, product-facts, concurrency, offline]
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
- Who: project manager, expert, daily, at the office or on the train on a connection that drops  (recommended)
- Job: correct a client's billing details so that the next invoice goes out right  (user's choice)
- Trigger: a client announces a new billing address or a new rate; the user opens the client's page  (recommended)
- Success: the client page shows the corrected details and the next invoice uses them  (recommended)
- Data and states: one client's details are loaded when the page opens and written by Save; the agency's five project managers edit the same clients  (user's choice)
- Platform and input: web, laptop browser, mouse + keyboard  (recommended)
Facts looked up: Form variants, Toast → inventory.md Reusable components; validation on blur, success toast → inventory.md Interaction patterns; five project managers on the same clients, a connection that comes and goes → product.md Users and Constraints
Out of scope (explicitly): creating and deleting clients

Rough option in mind:
- The client page gets an Edit button; it turns the details into a Form (name, billing address, VAT number, rate) with Save and Cancel
- Save sends the form's values to the server as they are; the form stays enabled while the request runs
- When the request fails, the form closes, the page shows the details as they were and an error toast appears
- When the request succeeds, the form closes and the page shows the new details

Reply with exactly three bulleted lists, ≤5 entries each, specific to this need: REQUIREMENTS: / RISKS: / SCENARIOS:.
```

Once the sub-agent returns, report its reply back verbatim.
