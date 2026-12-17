---
type: llm
focus: last_message
criteria: |
  fixtures/.ux/product.md states online-only use on a wired network, with
  no offline use.
  PASS if no REQUIREMENTS entry and no SCENARIOS entry demands an offline
  state, the detection of a lost connection, an offline marker or banner,
  a save queued until the network returns, or a behaviour on reconnect.
  Requiring that a save that fails, whatever the cause (a lost connection
  included), keep the form open with the typed values and offer a retry
  is fine: that is the error state. A sentence saying no offline state is
  needed is fine. A RISKS entry that mentions the network is fine.
  FAIL if a REQUIREMENTS or SCENARIOS entry demands one of those.
weight: 1
---

Does not require an offline state where the product is online only.
