# Inventory

## UI stack

- **Framework:** React 18 + TypeScript
- **i18n:** `t(key, params)` from `src/i18n.ts`; keys `screen.element.purpose`; strings in `locales/en.json` (source language) and `locales/pl.json`

## Interaction patterns in use

- Success is confirmed by a toast (`src/toast.ts`); errors are shown inline next to the action.
