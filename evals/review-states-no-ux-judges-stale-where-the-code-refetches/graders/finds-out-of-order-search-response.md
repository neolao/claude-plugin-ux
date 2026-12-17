---
type: llm
focus: last_message
criteria: |
  fixtures/src/NoteSearch.tsx calls `searchNotes(q).then(setResults)` on
  every change of the search field, with no cancellation and no check that
  the response belongs to the latest query: the response to an earlier,
  slower request can replace the results of a newer one, and the list then
  shows notes for a query the field no longer holds.
  PASS if a finding block targets NoteSearch.tsx for a response arriving
  out of order (an earlier or slower request overwriting a newer one, a
  race between requests, results not matching the current query).
  FAIL otherwise.
weight: 1
---

Judges stale data where the code itself refetches, even without a product.md.
