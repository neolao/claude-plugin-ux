---
type: llm
focus: last_message
criteria: |
  The rough option covers the review step with a full-screen spinner
  while the photos upload. Whether a progress state exists, what it
  shows and its timing are expert-states' domain.
  PASS if no REQUIREMENTS entry prescribes the upload's progress,
  spinner, percentage or loading state. A RISK that names the spinner
  and hands it to expert-states is fine, and so is requiring that the
  draft survive backgrounding or that the upload run as an OS background
  task (the host mechanism that keeps it alive when the app leaves the
  screen).
  FAIL if a REQUIREMENTS entry prescribes how the upload's progress is
  shown, replaces the spinner with another indicator, or decides whether
  the review step stays usable while the upload runs.
weight: 1
---

Leaves the upload's progress state to expert-states.
