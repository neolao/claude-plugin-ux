# Inventory

## UI stack

- **Framework / UI layer:** React 18 + TypeScript
- **Styling approach:** plain CSS in `src/styles.css`
- **i18n:** `t(key)` from `src/i18n.ts`, strings in the same file
- **UI testing:** none

## Screens

| Screen | Source | Purpose |
|---|---|---|
| Board header | src/BoardTitle.tsx | the board name, renamed in place |
| Members | src/members/MemberList.tsx | who has access to the board |

## Interaction patterns in use

- inline edit in place, Enter saves, Esc restores
