# Product — Deskline

Deskline is a web helpdesk where a support team answers the tickets of its customers' companies.

## Platform & surface

- **Platform:** web (Chrome and Edge)
- **Devices & input:** mouse + keyboard, 1280 px laptops for most agents, 1920 px monitors for the team leads
- **Runs with:** `npm run dev`, http://localhost:3000

## Users

| Role | Expertise | Frequency of use | Context of use | Main goal |
|---|---|---|---|---|
| Support agent | expert | daily, all day | works the queue top to bottom, 50 to 200 open tickets | every ticket answered within its SLA |
| Team lead | expert | daily | checks the queue between meetings | no ticket left behind |

## Jobs to be done

1. When the day starts, the agent wants to see the open tickets in the order to work them, so that nobody waits too long.
2. When a ticket is opened, the agent wants its whole thread and the requester's company, so that the answer fits.

## Constraints

- **Brand / design system:** `.ux/style.md` adopted
- **Accessibility target:** WCAG 2.2 AA
- **Localization:** English and German
- **Performance / offline / other:** none

## Vocabulary

- **Ticket:** one request from a customer, with its thread.
- **SLA:** the response deadline of a ticket, set by its priority and the customer's contract.
- **Queue:** the list of open tickets.
