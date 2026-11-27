# UI inventory — Dropr

## UI stack

- **Framework / UI layer:** React Native 0.76 with Expo, one codebase for iOS and Android
- **Component library / design system:** in-house `src/components/`
- **Styling approach:** StyleSheet with tokens in `src/theme/tokens.ts`
- **UI state management:** Zustand; nothing persisted to disk except the round itself
- **Routing / navigation:** React Navigation native stack (`Round` → `Stop` → nested screens)
- **i18n:** i18next, keys `screen.element.purpose`
- **UI testing:** Detox

## Screens / views

| Screen | Entry point (route / menu / panel) | Source | Purpose | Capture |
|---|---|---|---|---|
| Round | app launch, the stack's root | src/screens/Round.tsx | the day's stops | |
| Stop | row of the Round list | src/screens/Stop.tsx | one stop: address, parcels, proof of delivery | |
| ProofCamera | "Proof" button on Stop | src/screens/ProofCamera.tsx | photo of the delivered parcel | |

## Reusable components

| Component | Source | Used for | States / variants supported |
|---|---|---|---|
| PrimaryButton | src/components/PrimaryButton.tsx | the main action of a screen | default, disabled, loading |
| PhotoStrip | src/components/PhotoStrip.tsx | thumbnails of attached photos | empty, filled |
| TextArea | src/components/TextArea.tsx | multi-line input | default, error |

## Interaction patterns in use

- every screen is a card of the native stack; the header's back arrow and the system Back pop it
- ProofCamera uses expo-camera in-app
- no screen keeps its input when the app goes to the background and the OS reclaims it

## Known gaps

- form drafts live in memory only
