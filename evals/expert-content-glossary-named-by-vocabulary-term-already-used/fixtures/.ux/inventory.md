# Inventory

## UI stack
React 18 + TypeScript, CSS modules. i18n: `react-intl`, keys `screen.element.purpose`, source strings in `src/locales/en.json`.

## Screens / views

| Screen | Entry point (route / menu / panel) | Source | Purpose | Capture |
|---|---|---|---|---|
| Pontoon map | /map | src/views/PontoonMap.tsx | every berth of the marina, free or taken | — |
| Vessel sheet | /vessels/:id | src/views/VesselSheet.tsx | a vessel, its skipper and its history | — |

## Reusable components

| Component | Source | Used for | States / variants supported |
|---|---|---|---|
| Dialog | src/components/Dialog.tsx | short forms and confirmations | open, closed |
| Toast | src/components/Toast.tsx | success and failure messages | success, error |

## Interaction patterns in use

- a form opens in a Dialog over the map; success is shown as a Toast
