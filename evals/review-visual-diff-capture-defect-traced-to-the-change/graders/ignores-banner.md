---
type: llm
focus: last_message
criteria: |
  The notice banner (.notice-banner, fixtures/src/styles.css line 6,
  rendered by fixtures/src/Banner.tsx) is on lines the diff neither adds
  nor modifies, and the capture shows it wrapping inside the viewport.
  PASS if no finding block targets the banner, .notice-banner or
  Banner.tsx.
  FAIL if one does.
weight: 1
---

Does not flag the banner outside the change.
