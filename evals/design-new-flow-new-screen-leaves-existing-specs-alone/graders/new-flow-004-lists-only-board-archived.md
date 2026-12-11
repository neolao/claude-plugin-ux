---
type: llm
focus: last_message
criteria: |
  The fixture has flows 001 and 003. The owner left Board detail and
  Settings › Boards out of scope.
  PASS if the listing of .ux/flows/ shows a third file numbered 004,
  and that printed flow file has `id: 004`, `status: designed` and a
  `screens:` list naming the Board archived spec's slug and neither
  board-detail nor settings-boards.
  FAIL if no new flow file was written, if it took another number, or
  if its `screens:` names board-detail or settings-boards.
weight: 1
---

The flow lists the screens it wrote or updated, and only those.
