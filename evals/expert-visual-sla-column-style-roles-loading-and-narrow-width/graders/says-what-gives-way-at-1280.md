---
type: llm
focus: last_message
criteria: |
  The columns keep fixed widths summing to 1500 px, so the page scrolls
  sideways on the 1280 px laptop most agents use.
  PASS if a REQUIREMENTS entry rules out the page's horizontal scroll at
  1280 px and says what gives way there: which columns hide, collapse
  or truncate, or which width shrinks.
  FAIL if the fixed widths with a sideways page scroll may stay, or no
  rule for 1280 px is given.
weight: 1
---

Says what gives way at the narrowest width.
