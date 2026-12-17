# UI inventory — Cantor

## UI stack

- **Framework / UI layer:** React 18 + TypeScript (`src/`)
- **Component library / design system:** none
- **Styling approach:** plain CSS
- **UI state management:** React state
- **Routing / navigation:** react-router, two routes
- **i18n:** none — one language (English); UI strings live in `src/strings.ts`, imported by the components
- **UI testing:** none

## Screens / views

| Screen | Entry point (route / menu / panel) | Source | Purpose | Capture |
|---|---|---|---|---|
| Score list | / | src/ScoreList.tsx | every score, its copies and who holds them | — |
| Singer list | /singers | src/SingerList.tsx | the choir's singers and their loans | — |

## Reusable components

| Component | Source | Used for | States / variants supported |
|---|---|---|---|
| Dialog | src/Dialog.tsx | short forms | open, closed |
| Notice | src/Notice.tsx | success and failure messages | success, error |

## Interaction patterns in use

- a form opens in a Dialog over the list; the result is shown as a Notice above the list
