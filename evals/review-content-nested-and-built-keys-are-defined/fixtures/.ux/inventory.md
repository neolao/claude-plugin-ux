# Inventory

## UI stack

- **Framework:** React 18 + TypeScript
- **i18n:** `t(key)` from `src/i18n.ts`; keys `screen.element.purpose`, written with dots and stored nested; strings in `locales/en.json` (source language) and `locales/es.json`

## Interaction patterns in use

- Success is confirmed by a toast (`src/toast.ts`).
