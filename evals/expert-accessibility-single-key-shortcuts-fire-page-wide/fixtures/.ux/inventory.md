# Inventory

## UI stack
React 18 + TypeScript, CSS modules. No component library.

## Screens / views

| Screen | Entry point (route / menu / panel) | Source | Purpose | Capture |
|---|---|---|---|---|
| Inbox | /inbox | src/inbox/Inbox.tsx | the search field, the conversation list and the open conversation with its reply composer | — |
| Settings | /settings | src/settings/Settings.tsx | the agent's own preferences, one section per topic | — |

## Components

| Component | Path | Role |
|---|---|---|
| Button | `src/ui/Button.tsx` | every button; variants primary, secondary, danger |
| SearchField | `src/ui/SearchField.tsx` | a labelled text input that filters the conversation list as the agent types |
| Composer | `src/inbox/Composer.tsx` | the labelled textarea where the agent writes a reply |
| Dialog | `src/ui/Dialog.tsx` | modal dialog; traps focus and restores it on close |
| Toast | `src/ui/Toast.tsx` | transient message with an optional action, stays while hovered or focused |

## Accessibility primitives

- `useAnnounce()` — `src/a11y/announce.ts`: returns `announce(message, politeness?)`, which writes into the app's single polite live region mounted in `App.tsx`
- `useRovingTabIndex(count)` — `src/a11y/roving.ts`: returns `[activeIndex, setActiveIndex, onKeyDown]`; ArrowUp / ArrowDown / Home / End move the active index, the active item gets `tabIndex={0}`, the others `-1`
- focus ring token `--focus-ring` (2 px, 3.4:1 against every surface)

## Interaction patterns

- Archive, assign and snooze: no confirmation dialog; a Toast with Undo for 8 s, announced through `useAnnounce()`; the action stays reachable afterwards from the conversation's "More" menu
