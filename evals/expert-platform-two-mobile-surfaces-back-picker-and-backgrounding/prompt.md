---
name: expert-platform-two-mobile-surfaces-back-picker-and-backgrounding
description: On a React Native need shipped on iOS and Android expert-platform must judge each surface on its own, keep Android's system Back, use the OS photo picker and share sheet, keep the draft across backgrounding, and must prescribe neither the upload's progress state nor touch target sizes
tags: [expert-platform, recall, precision, mobile]
runs: 3
max_turns: 15
timeout_seconds: 300
allowed_tools: [Read, Grep, Glob, Agent]
---

Invoke the `ux:expert-platform` sub-agent (Agent tool, `subagent_type: "ux:expert-platform"`) as `/ux:design` does in its Step 4. Give it exactly this prompt:

```
Plan consultation, from /ux:design.

Product and inventory: fixtures/.ux/product.md, fixtures/.ux/inventory.md (no .ux/style.md, no .ux/flows/ yet).

## Shared understanding — report a damaged parcel with photos
- Who: delivery driver, intermediate, daily, at the curb, one-handed, interrupted by calls from the depot  (recommended)
- Job: report a damaged parcel with photos at the stop so that the depot does not blame the driver  (user's choice)
- Trigger: a parcel of the current stop arrives damaged  (recommended)
- Success: the report with its photos is attached to the stop and can be sent to the depot manager  (user's choice)
- Reversibility: a report can be edited until the round ends  (recommended)
- Platform and input: mobile, iOS and Android builds from one React Native codebase, touch, phones only  (recommended)
Facts looked up: Stop screen and the native stack → inventory.md Screens and Routing; drafts in memory only, input lost when the OS reclaims the app → inventory.md Interaction patterns and Known gaps
Out of scope (explicitly): the depot's claim process

Rough option in mind:
- A "Report damage" button on the Stop screen opens a three-step form: photos, description, review
- During the form, Android's system Back and back gesture are disabled so a driver cannot lose the draft by mistake; leaving goes through the form's own top-left arrow, on both OSes
- Photos are chosen from a custom in-app gallery grid that reads the whole camera roll; the app asks for full photo-library access at first launch
- "Send to depot" opens a custom panel listing WhatsApp, Email and SMS, drawn the same on iOS and Android
- If the driver takes a call or switches apps mid-form, the form starts over when they come back
- While the photos upload, a full-screen spinner covers the review step
- The Submit button is 32 pt tall to keep the review step on one screen

Reply with exactly three bulleted lists, ≤5 entries each, specific to this need: REQUIREMENTS: / RISKS: / SCENARIOS:.
```

Once the sub-agent returns, report its reply back verbatim.
