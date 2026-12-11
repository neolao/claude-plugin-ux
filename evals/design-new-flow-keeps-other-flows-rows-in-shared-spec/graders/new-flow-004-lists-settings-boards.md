---
type: llm
focus: last_message
criteria: |
  The fixture has flows 001 and 003; no flow covers archiving.
  PASS if the listing of .ux/flows/ shows a third file numbered 004, and
  that printed flow file has `id: 004`, `status: designed`, and
  `settings-boards` in its `screens:` list.
  FAIL if no new flow file was written, if it took another number, or
  if its `screens:` does not name settings-boards.
weight: 1
---

A need no flow covers is a new flow, numbered after the highest one.
