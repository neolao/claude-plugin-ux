# Shelfy

Shelfy lets a store manager lay out the shelves of a shop in 3D: add shelves along an aisle, move and resize them, check the plan before the fitters arrive.

## Distribution

Each release is built with Unity 2022 LTS (File > Build Settings, scene `Assets/Scenes/Plan.unity`) for Windows and macOS and sent to the stores as an installer. Store managers run the installed application; they do not have Unity.

## Layout

- `Assets/UI/` — the Plan view, its toolbar and the Properties panel (UI Toolkit, `PlanView.uxml`, `Theme.uss`)
- `Assets/UI/Elements/` — the elements the views share
- `Assets/Plan/` — the plan, its commands and their history
