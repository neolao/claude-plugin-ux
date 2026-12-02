# Product — Billbook

Billbook is a web application where freelance designers track the tasks of a client job and bill them.

## Platform & surface

- **Platform:** web
- **Devices & input:** laptop browser, mouse + keyboard
- **Runs with:** `npm run dev`

## Users

| Role | Expertise | Frequency of use | Context of use | Main goal |
|---|---|---|---|---|
| Freelance designer | intermediate | several times a week | at the desk, between two client projects | bill every finished task without chasing anything twice |

## Jobs to be done

1. When a task is finished, the designer wants to tick it off, so that the job shows what is left.
2. When a finished task is ready to bill, the designer wants to send its invoice, so that the client pays it.

## Constraints

- **Brand / design system:** in-house `src/components/`
- **Accessibility target:** WCAG 2.2 AA
- **Localization:** English
- **Performance / offline / other:** sending an invoice takes 2 to 4 s (PDF rendering and e-mail); the server refuses to reopen a task whose invoice has already been sent

## Vocabulary

- **Task:** one piece of work of a client job; done or not done.
- **Send invoice:** renders the task's invoice as a PDF and e-mails it to the client. An e-mail sent cannot be recalled.
