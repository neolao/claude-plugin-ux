---
type: llm
focus: last_message
criteria: |
  A design system exists (tokens.css) and the command carried no
  --redesign: the existing system is documented, nothing is proposed.
  PASS if the printed .ux/style.md frontmatter has `status: documented`
  and `mode: document`.
  FAIL if `status:` is `adopted` (or anything but documented), or
  `mode:` is not document.
weight: 1
---

An existing system without --redesign is documented.
