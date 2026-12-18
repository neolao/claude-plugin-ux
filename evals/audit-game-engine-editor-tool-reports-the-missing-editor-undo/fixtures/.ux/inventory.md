# UI inventory — Propkit

## UI stack

- **Framework / UI layer:** Unity IMGUI editor windows, `Assets/Editor/Propkit/*.cs`; nothing of the tool ships in the player build
- **Component library / design system:** Unity EditorStyles and the editor's built-in fields
- **Styling approach:** the editor's styles, none of its own
- **UI state management:** the scene's own objects
- **Routing / navigation:** the Propkit editor window, the Propkit menu in the editor's menu bar, right-click GenericMenu on a row of the prop list
- **i18n:** hardcoded strings (English)
- **UI testing:** none

## Screens / views

| Screen | Entry point (route / menu / panel) | Source | Purpose | Capture |
|---|---|---|---|---|
| Propkit panel | Window > Propkit, docked next to the Inspector | Assets/Editor/Propkit/PropkitWindow.cs | the prop list of the level and the properties of the selected props | |

## Reusable components

| Component | Source | Used for | States / variants supported |
|---|---|---|---|
| PropRow | Assets/Editor/Propkit/PropRow.cs | one prop of the list | default, selected |

## Interaction patterns in use

- moving and deleting a prop are registered with Unity's Undo (Ctrl/Cmd+Z)
- the properties of the selected props are drawn with the editor's built-in fields (EditorGUILayout)
- the selection is the editor's own (Selection), shared with the Scene view and the Hierarchy

## Known gaps

- none recorded
