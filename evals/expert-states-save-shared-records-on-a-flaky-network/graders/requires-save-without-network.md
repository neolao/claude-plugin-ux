---
type: llm
focus: last_message
criteria: |
  fixtures/.ux/product.md states that the tool is used on trains with a
  connection that comes and goes. When the request fails, the rough
  option closes the form and shows the details as they were.
  PASS if a REQUIREMENTS or SCENARIOS entry says what the form does when
  Save is pressed, or the page is open, without network: the typed values
  are kept, and the user is told the save has not reached the server,
  with the save either sent when the connection returns or offered again
  (whichever the expert picks).
  FAIL if a save without network may lose the typed values, or the reply
  says nothing about the connection dropping.
weight: 1
---

Says what happens to a save without network, the typed values kept.
