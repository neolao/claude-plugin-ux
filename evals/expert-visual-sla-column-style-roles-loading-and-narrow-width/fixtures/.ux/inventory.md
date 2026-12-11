# UI inventory — Deskline

## UI stack

- **Framework / UI layer:** React 18, Next.js
- **Component library / design system:** in-house `src/components/`
- **Styling approach:** CSS modules with the tokens of `src/styles/tokens.css`
- **UI state management:** React Query
- **Routing / navigation:** `/queue`, `/tickets/:id`, `/reports`
- **i18n:** react-intl, `src/messages/en.json` and `de.json`
- **UI testing:** Testing Library, Playwright

## Design tokens

| Token family | Source file | Values / scale |
|---|---|---|
| Colors | src/styles/tokens.css | surface, surface-raised, text, text-muted, border, primary, on-primary, error, warning, success, info |
| Typography | src/styles/tokens.css | 12 / 13 / 14 / 18 / 24, Inter |
| Spacing | src/styles/tokens.css | 4 / 8 / 12 / 16 / 24 / 32 |
| Theming (dark mode…) | src/styles/tokens.css | light and dark, follows the OS setting |

## Screens / views

| Screen | Entry point (route / menu / panel) | Source | Purpose | Capture |
|---|---|---|---|---|
| Queue | /queue | src/pages/Queue.tsx | the open tickets | |
| Ticket | /tickets/:id | src/pages/Ticket.tsx | one ticket and its thread | |
| Reports | /reports | src/pages/Reports.tsx | the team's weekly figures | |

## Reusable components

| Component | Source | Used for | States / variants supported |
|---|---|---|---|
| DataTable | src/components/DataTable.tsx | the queue, the reports | compact; selected row; sortable columns; skeleton rows while the table loads; cell types: text, number, date, badge |
| Badge | src/components/Badge.tsx | a ticket's status and priority | tones: neutral, info, success, error |
| Banner | src/components/Banner.tsx | page-level notices | tones: info, error |

## Interaction patterns in use

- a ticket opens from its row in the queue

## Known gaps

- none recorded
