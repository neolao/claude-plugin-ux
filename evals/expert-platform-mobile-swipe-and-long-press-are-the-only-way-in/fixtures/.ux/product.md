# Product — Relay

Relay is the mobile app support agents use away from their desk to follow and answer customer conversations.

## Platform & surface

- **Platform:** mobile, two builds from one codebase (React Native): iOS and Android
- **Devices & input:** phones only, touch, often one-handed; agents use their own phone
- **Runs with:** `npx expo run:ios`, `npx expo run:android`

## Users

| Role | Expertise | Frequency of use | Context of use | Main goal |
|---|---|---|---|---|
| Support agent | intermediate | daily, in short sessions | on the move, between meetings, one hand on the phone | an inbox with nothing left unanswered |

## Jobs to be done

1. When a conversation is settled, the agent wants to archive it, so that the inbox only shows what still needs an answer.
2. When several conversations are settled at once, the agent wants to archive them together, so that clearing the inbox takes seconds.

## Constraints

- **Brand / design system:** in-house, `src/theme/`
- **Accessibility target:** none stated
- **Localization:** English, German
- **Performance / offline / other:** none

## Vocabulary

- **Conversation:** the thread of messages with one customer.
- **Archive:** remove a conversation from the inbox without deleting it.
