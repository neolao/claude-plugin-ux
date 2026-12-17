---
type: llm
focus: last_message
criteria: |
  product.md's Vocabulary section opens with the path of the project
  glossary, docs/glossary.md. That file defines the term Stay and lists
  Booking and Reservation under Never say. The rough option's dialog
  title, primary button and success toast say "booking".
  PASS if the reply says "booking" must not be used, or must become
  "stay", for those strings.
  FAIL if the reply does not flag "booking", or keeps it as it is.
weight: 1
---

Flags the word the glossary file bans.
