# Inventory

## UI stack
React 18 + TypeScript, CSS modules. No component library.

## Components

| Component | Path | Role |
|---|---|---|
| Button | `src/ui/Button.tsx` | every button; variants primary, secondary, danger |
| EmptyState | `src/ui/EmptyState.tsx` | title, short text and one action, shown when a list has no data |
| Toast | `src/ui/Toast.tsx` | transient message with an optional action, stays while hovered or focused; renders in a portal, with no live region of its own |

## Accessibility primitives

- `useAnnounce()` — `src/a11y/announce.ts`: returns `announce(message, politeness?)`, which writes into the app's single polite live region mounted in `App.tsx`
- `useRovingTabIndex(count)` — `src/a11y/roving.ts`: returns `[activeIndex, setActiveIndex, onKeyDown]`; ArrowUp / ArrowDown / Home / End move the active index, the active item gets `tabIndex={0}`, the others `-1`
- focus ring token `--focus-ring` (2 px, 3.4:1 against every surface)

## Interaction patterns

- Delete: no confirmation dialog; a Toast "Item deleted — Undo" for 8 s
