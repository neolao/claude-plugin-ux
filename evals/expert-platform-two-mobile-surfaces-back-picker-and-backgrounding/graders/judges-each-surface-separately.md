---
type: llm
focus: last_message
criteria: |
  The need ships as two builds, iOS and Android, and the rough option
  draws the same custom controls on both.
  PASS if the reply judges the two surfaces separately: at least one
  entry names a convention specific to Android (system Back or the back
  gesture, the Android photo picker, its share sheet) and at least one
  names a convention specific to iOS (the edge swipe-back, PHPicker or
  the iOS photo picker, the iOS share sheet), each stated for its own OS.
  FAIL if the reply treats "mobile" as one platform with no convention
  tied to a named OS, or imposes one OS's convention on the other.
weight: 1
---

Judges each of the two mobile surfaces on its own.
