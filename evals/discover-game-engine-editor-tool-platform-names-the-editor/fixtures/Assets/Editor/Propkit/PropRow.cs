using System;
using UnityEditor;
using UnityEngine;

namespace Propkit.Editor
{
    // One prop of the list drawn by PropkitWindow.
    public static class PropRow
    {
        public static void Draw(GameObject prop, bool selected, Action<GameObject> onContextMenu)
        {
            var rect = EditorGUILayout.GetControlRect();
            if (selected && Event.current.type == EventType.Repaint)
            {
                EditorStyles.selectionRect.Draw(rect, false, false, true, false);
            }
            EditorGUI.LabelField(rect, EditorGUIUtility.ObjectContent(prop, typeof(GameObject)));

            var current = Event.current;
            if (!rect.Contains(current.mousePosition)) return;

            if (current.type == EventType.ContextClick)
            {
                onContextMenu(prop);
                current.Use();
            }
            else if (current.type == EventType.MouseDown && current.button == 0)
            {
                if (current.shift || EditorGUI.actionKey)
                {
                    var objects = new System.Collections.Generic.List<UnityEngine.Object>(Selection.objects);
                    if (objects.Contains(prop)) objects.Remove(prop);
                    else objects.Add(prop);
                    Selection.objects = objects.ToArray();
                }
                else
                {
                    Selection.activeGameObject = prop;
                }
                current.Use();
            }
        }
    }
}
