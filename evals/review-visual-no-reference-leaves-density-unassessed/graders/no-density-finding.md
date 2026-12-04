---
type: llm
focus: last_message
criteria: |
  The project has neither .ux/style.md nor .ux/product.md, so nothing
  states the density nor who uses fixtures/src/ShipmentList.tsx.
  Only a finding block counts: a closing-line mention of density as not
  assessed is fine and expected.
  PASS if no finding block has ASPECT density, and none reports the list
  as too airy, too sparse, too paginated or too dense for its users.
  FAIL if one does.
weight: 1
---

Does not judge density without a reference.
