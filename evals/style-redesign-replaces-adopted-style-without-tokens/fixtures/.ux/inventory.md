# UI inventory — Cuecard

> Written by `/ux:discover`, refreshed by `/ux:implement`. Describes the UI as it *is*, not as it should be.

## UI stack

- **Framework / UI layer:** Electron 31 — React 18 renderer (`src/renderer/`)
- **Component library / design system:** in-house, `src/renderer/components/`
- **Styling approach:** plain CSS in `src/renderer/styles/app.css`, inline styles in the components; no tokens, every value is a literal
- **UI state management:** React `useState` per screen
- **Routing / navigation:** react-router `HashRouter` (`src/renderer/App.tsx`); every route is reached from the menu bar declared in `electron/main.ts` — the renderer has no navigation bar
- **i18n:** none — a single map in `src/renderer/strings.ts`, English
- **UI testing:** none

## Design tokens

| Token family | Source file | Values / scale |
|---|---|---|
| Colors | none | literals in `src/renderer/styles/app.css`, `src/renderer/components/Button.tsx`, `src/renderer/components/Panel.tsx`: #ffffff, #f4f4f5, #18181b, #15803d, #b45309 |
| Typography | none | a system UI stack and a mono stack in `src/renderer/styles/app.css`; no size scale (browser default 16 px, `1rem` panel titles) |
| Spacing | none | 4 / 8 / 12 / 16 px literals in `app.css` and the components |
| Radii / borders | none | 3 px in `Button.tsx` and `Panel.tsx` |
| Breakpoints | none | window min width 900 px (`electron/main.ts`) |
| Motion | none | 120 ms opacity transition in `Button.tsx` |
| Theming (dark mode…) | none | light only |

## Screens / views

| Screen | Entry point (route / menu / panel) | Source | Purpose | Capture |
|---|---|---|---|---|
| Cue sheet | `/` — File › New Cue Sheet (Cmd/Ctrl+N), Window › Cue Sheet (Cmd/Ctrl+1) | src/renderer/screens/CueSheet.tsx | write the cues and run the show with Standby / Go | none — app not launched |
| Cue library | `/library` — Window › Cue Library (Cmd/Ctrl+2) | src/renderer/screens/CueLibrary.tsx | insert a reusable cue into the sheet | none — app not launched |
| Preferences | `/preferences` — File › Preferences… (Cmd/Ctrl+,) | src/renderer/screens/Preferences.tsx | set the GO key and the standby delay | none — app not launched |

## Reusable components

| Component | Source | Used for | States / variants supported |
|---|---|---|---|
| Button | src/renderer/components/Button.tsx | every action | tones: default, go, standby |
| Panel | src/renderer/components/Panel.tsx | framing a list with a title | one variant |

## Interaction patterns in use

- every screen is reached from the menu bar with an accelerator; the renderer draws no navigation
- the current cue is marked by a bold row; Standby and Go are buttons on each row

## Known gaps

- no design tokens yet — `style.md` is the reference until `/ux:implement` creates them
- `src/renderer/screens/CueSheet.tsx:41` — the current row is marked by an inline `fontWeight`, no class for the selected state
- no focus style anywhere: `not found: outline or :focus-visible in src/renderer/styles/`
