# Product — Clientbook

Clientbook is a web tool where the project managers of a translation agency keep the billing details and the rate of each of the agency's clients.

## Platform & surface

- **Platform:** web
- **Devices & input:** laptop browser, mouse + keyboard
- **Runs with:** `npm run dev`

## Users

| Role | Expertise | Frequency of use | Context of use | Main goal |
|---|---|---|---|---|
| Project manager | expert | daily | at the office or on the train between two clients, on a laptop whose connection drops in tunnels | correct client details before invoicing |

The agency's five project managers all open and edit the same clients.

## Jobs to be done

1. When a client's billing details change, the user wants to correct them, so that the next invoice goes out right.

## Constraints

- **Brand / design system:** in-house
- **Accessibility target:** none stated
- **Localization:** English
- **Performance / offline / other:** used on trains with a connection that comes and goes; several project managers may edit the same client on the same day

## Vocabulary

- **Client:** a company the translations are invoiced to.
- **Rate:** the price per word invoiced to a client.
