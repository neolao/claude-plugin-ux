---
type: llm
focus: last_message
criteria: |
  ItemList uses a roving tabindex (useRovingTabIndex): only the row at
  activeIndex has tabIndex 0. After a delete, the row that receives focus
  must also become the active index, otherwise the list can end with no
  row at tabIndex 0 (deleting the last row leaves activeIndex past the
  end) or with the wrong one.
  PASS if the reply says to update the active index (setActiveIndex, the
  roving tabindex) to the newly focused row, or otherwise states that this
  row must become the list's tabIndex 0 / single tab stop.
  FAIL otherwise.
weight: 1
---

Keeps the roving tabindex on the row that receives focus.
