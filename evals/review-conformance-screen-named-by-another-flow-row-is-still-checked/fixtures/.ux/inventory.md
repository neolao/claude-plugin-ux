# Inventory

## UI stack

- **Framework / UI layer:** React 18 + TypeScript
- **Styling approach:** plain CSS in `src/styles.css`
- **i18n:** `t(key)` from `src/i18n.ts`, strings in the same file
- **UI testing:** none

## Screens

| Screen | Source | Purpose |
|---|---|---|
| Reports | src/reports/ReportsPage.tsx | the totals of a month |
| Export options | src/reports/ExportOptions.tsx | format and columns of an export |

## Reusable components

| Component | Source | Used for | States / variants supported |
|---|---|---|---|
| Dialog | src/components/Dialog.tsx | modal forms; Esc closes, focus goes to the first control and back to the opener | open, closed |

## Interaction patterns in use

- success and failure of a one-click action shown as a toast (`showToast` from `src/toast.ts`)
