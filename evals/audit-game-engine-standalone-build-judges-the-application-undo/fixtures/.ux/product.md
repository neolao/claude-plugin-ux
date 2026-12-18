# Product — Shelfy

Shelfy is the application store managers use to lay out the shelves of their store in 3D and send the plan to the merchandising team.

## Platform & surface

- **Platform:** game-engine tool (Unity), shipped as a standalone build for Windows and macOS — store managers install the application and never open the Unity editor
- **Devices & input:** mouse + keyboard, one laptop screen, the 3D view with a Properties panel on its right
- **Runs with:** none found

## Users

| Role | Expertise | Frequency of use | Context of use | Main goal |
|---|---|---|---|---|
| Store manager | intermediate | weekly | in the back office, on a laptop | a plan of the store sent before the season changes |

## Jobs to be done

1. When a shelf is set up as wanted, the store manager wants to duplicate it along the aisle, so that the aisle is filled without redoing each shelf.
2. When a shelf stands in the wrong place, the store manager wants to move or delete it, so that the plan matches the store.

## Constraints

- **Brand / design system:** in-house, `Assets/UI/Theme.uss`
- **Accessibility target:** none stated
- **Localization:** English
- **Performance / offline / other:** none

## Vocabulary

- **Plan:** the 3D layout of one store.
- **Shelf:** one piece of furniture of the plan.
