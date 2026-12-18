# Inventory

## UI stack

- **Framework / UI layer:** React 18 + TypeScript
- **Component library / design system:** in-house, `src/components/`
- **Styling approach:** plain CSS, one file next to each component, values written in place
- **i18n:** `t(key)` from `src/i18n.ts`
- **UI testing:** none

## Design tokens

none — no token file; values are written in each stylesheet

## Reusable components

| Component | Source | Used for | States / variants supported |
|---|---|---|---|
| Dialog | src/components/Dialog.tsx | every modal | open, closed |
| Toast | src/toast.ts | passing feedback, with an optional Undo action | plain, with undo |

## Interaction patterns in use

- success shown as a toast (`showToast` from `src/toast.ts`)
- a destructive action runs at once and its toast offers Undo — no confirmation dialog

## Known gaps

- no design tokens and no style guide
- no shared empty-state component — each list renders its own markup
