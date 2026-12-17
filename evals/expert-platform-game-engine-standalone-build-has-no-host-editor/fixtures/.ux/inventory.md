# UI inventory — Shelfy

## UI stack

- **Framework / UI layer:** Unity 2022 LTS, UI Toolkit at runtime (`UIDocument`), `Assets/UI/*.uxml`, `*.uss`; the application ships as a player build, the project has no editor windows
- **Component library / design system:** in-house runtime elements in `Assets/UI/Elements/`
- **Styling approach:** USS with variables in `Assets/UI/Theme.uss`
- **UI state management:** one `PlanStore` per open plan
- **Routing / navigation:** one scene; the toolbar above the 3D view, the Properties panel, right-click menus on shelves
- **i18n:** hardcoded strings (English)
- **UI testing:** none

## Screens / views

| Screen | Entry point (route / menu / panel) | Source | Purpose | Capture |
|---|---|---|---|---|
| Plan view | application launch, after a plan is opened | Assets/UI/PlanView.cs | the 3D view, its toolbar and the selection | |
| Properties panel | right side of the Plan view, follows the selection | Assets/UI/PropertiesPanel.cs | the properties of the selected shelves | |

## Reusable components

| Component | Source | Used for | States / variants supported |
|---|---|---|---|
| ToolbarButton | Assets/UI/Elements/ToolbarButton.cs | one action of the toolbar | default, disabled |
| NumberField | Assets/UI/Elements/NumberField.cs | a numeric property, typed or dragged | default, mixed values |
| ContextMenu | Assets/UI/Elements/ContextMenu.cs | the right-click menu of a shelf | default |

## Interaction patterns in use

- moving, rotating and deleting a shelf go through `PlanHistory` (`Assets/Plan/PlanHistory.cs`), one stack, Ctrl/Cmd+Z and Ctrl/Cmd+Shift+Z
- the selection is shared between the 3D view and the Properties panel (click, Shift-click, marquee)

## Known gaps

- none recorded
