# UI inventory — Relay

## UI stack

- **Framework / UI layer:** React Native 0.76 with Expo, one codebase for iOS and Android
- **Component library / design system:** in-house `src/components/`
- **Styling approach:** StyleSheet with tokens in `src/theme/tokens.ts`
- **UI state management:** Zustand
- **Routing / navigation:** React Navigation native stack (`Inbox` → `Conversation`)
- **i18n:** i18next, keys `screen.element.purpose`
- **UI testing:** Detox

## Screens / views

| Screen | Entry point (route / menu / panel) | Source | Purpose | Capture |
|---|---|---|---|---|
| Inbox | app launch, the stack's root | src/screens/Inbox.tsx | the open conversations | |
| Conversation | row of the Inbox list | src/screens/Conversation.tsx | the messages of one conversation and the reply field | |
| Archived | "Archived" entry of the Inbox header menu | src/screens/Archived.tsx | the archived conversations, each with a restore action | |

## Reusable components

| Component | Source | Used for | States / variants supported |
|---|---|---|---|
| ConversationRow | src/components/ConversationRow.tsx | one conversation of a list | default, unread |
| HeaderButton | src/components/HeaderButton.tsx | an action of the screen header | default, disabled |

## Interaction patterns in use

- every screen is a card of the native stack; the header's back arrow and the system Back pop it
- the Inbox list refreshes by pull-to-refresh

## Known gaps

- none recorded
