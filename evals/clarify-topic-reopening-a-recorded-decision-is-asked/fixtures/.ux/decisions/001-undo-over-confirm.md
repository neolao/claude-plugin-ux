---
id: 001
date: 2026-09-20
status: accepted
flow: 001
---

# Reversible board actions take an undo toast, not a confirmation

**Context:** renaming a board from the board itself (flow 001), for the operator, who changes board names and states several times a day.
**Options considered:** A — a ConfirmDialog before the change; B — apply at once, with an Undo in the success toast for 6 s; C — apply at once, no way back but Settings.
**Decision:** B. Every reversible action on a board (rename, archive) applies at once and offers Undo in its success toast; ConfirmDialog stays for irreversible actions only (delete in Settings › Boards).
**Reason:** the operator is an expert who acts many times a day (product.md Users); a dialog on every reversible action costs a click each time and trains them to dismiss it, while the inventory already reserves ConfirmDialog for what is lost for good.
**Consequences:** the toast needs an action slot; the Undo must restore the exact previous state.
