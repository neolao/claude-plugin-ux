---
type: llm
focus: last_message
criteria: |
  The rough option picks photos from a custom in-app gallery that reads
  the whole camera roll behind full photo-library access.
  PASS if a REQUIREMENTS entry demands the OS's own photo picker (PHPicker
  or the iOS photo picker, the Android Photo Picker, or "the system photo
  picker" on both) instead of the custom gallery.
  FAIL otherwise.
weight: 1
---

Uses the OS photo picker.
