# Inventory

## UI stack
React 18 + TypeScript, CSS modules. No component library.

## Design tokens

| Token family | Source file | Values / scale |
|---|---|---|
| Colors | src/styles/tokens.css | --surface #ffffff, --text #1f2933, --text-muted #5b6470, --primary #1d4ed8, --on-primary #ffffff |
| Motion | src/styles/tokens.css | --fast 150ms, --slow 300ms |

## Screens / views

| Screen | Entry point (route / menu / panel) | Source | Purpose | Capture |
|---|---|---|---|---|
| Inbox | /inbox | src/inbox/Inbox.tsx | the conversation list, its header and the open conversation | — |

## Components

| Component | Path | Role |
|---|---|---|
| Button | `src/ui/Button.tsx` | every button; variants primary, secondary, danger |
| Badge | `src/ui/Badge.tsx` | a count or a short status next to a label; the count is rendered as text |
| Spinner | `src/ui/Spinner.tsx` | shown while data loads; has `role="status"` and the name "Loading" |

## Accessibility primitives

- `useAnnounce()` — `src/a11y/announce.ts`: returns `announce(message, politeness?)`, which writes into the app's single polite live region mounted in `App.tsx`
- focus ring token `--focus-ring` (2 px, 3.4:1 against every surface)
