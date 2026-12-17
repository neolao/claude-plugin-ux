# Product — Clientbook

Clientbook is a web tool where a freelance translator keeps the billing details and the rate of each of their clients.

## Platform & surface

- **Platform:** web
- **Devices & input:** laptop browser, mouse + keyboard
- **Runs with:** `npm run dev`

## Users

| Role | Expertise | Frequency of use | Context of use | Main goal |
|---|---|---|---|---|
| Translator | expert | weekly | at the home office desk, wired network, one browser window | correct client details before invoicing |

Each Clientbook account belongs to one translator; nobody else opens its clients.

## Jobs to be done

1. When a client's billing details change, the user wants to correct them, so that the next invoice goes out right.

## Constraints

- **Brand / design system:** in-house
- **Accessibility target:** none stated
- **Localization:** English
- **Performance / offline / other:** online only, no offline use; the API answers under 500 ms

## Vocabulary

- **Client:** a company the translations are invoiced to.
- **Rate:** the price per word invoiced to a client.
