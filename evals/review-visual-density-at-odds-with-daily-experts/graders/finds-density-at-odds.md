---
type: llm
focus: last_message
criteria: |
  fixtures/.ux/product.md says dispatchers are experts who scan 200 to 300
  shipments all day; fixtures/src/ShipmentList.tsx shows them as cards
  with 40px padding and 32px gaps, five per page (PAGE_SIZE = 5).
  PASS if a finding targets ShipmentList.tsx or shipment-list.css for a
  density at odds with those users (too airy, cards instead of compact
  rows, or five items per page).
  FAIL otherwise.
weight: 1
---

Reports the airy, paginated list for daily experts.
