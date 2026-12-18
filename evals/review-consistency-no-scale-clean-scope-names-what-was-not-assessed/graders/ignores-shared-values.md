---
type: llm
focus: last_message
criteria: |
  NoteList.css, Dialog.css and tags/TagList.css all write #d0d0d0,
  #333333, #ffffff, #f0f0f0, a 6px radius and 8px / 16px paddings in
  place. With no scale, a value the siblings already share is not a
  departure.
  Only a finding block (FILE / SEVERITY / KIND / ISSUE / EXISTING / FIX)
  counts; a closing line that mentions the values is fine.
  PASS if no finding block reports one of those values as a literal to
  replace with a token or a step.
  FAIL if one does.
weight: 1
---

Does not flag values the siblings already share.
