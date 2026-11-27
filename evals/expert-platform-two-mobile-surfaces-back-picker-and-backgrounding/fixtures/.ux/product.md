# Product — Dropr

Dropr is the mobile app delivery drivers use during their round: the day's stops, proof of delivery, and incidents.

## Platform & surface

- **Platform:** mobile, two builds from one codebase (React Native): iOS and Android
- **Devices & input:** phones only, touch, often one-handed while holding a parcel; drivers use their own phone, Android and iPhone in about equal numbers
- **Runs with:** `npx expo run:ios`, `npx expo run:android`

## Users

| Role | Expertise | Frequency of use | Context of use | Main goal |
|---|---|---|---|---|
| Delivery driver | intermediate | daily, all day | at the curb, in the van, interrupted by calls from the depot | finish the round on time with every stop accounted for |

## Jobs to be done

1. When a parcel arrives damaged, the driver wants to report it with photos at the stop, so that the depot does not blame the driver.
2. When the depot asks for it, the driver wants to send the report to the depot manager, so that the claim can start the same day.

## Constraints

- **Brand / design system:** in-house, `src/theme/`
- **Accessibility target:** none stated
- **Localization:** English, Polish, Romanian
- **Performance / offline / other:** coverage drops in basements and rural areas; photos are large

## Vocabulary

- **Stop:** one delivery address of the round.
- **Damage report:** photos and a description attached to one stop.
