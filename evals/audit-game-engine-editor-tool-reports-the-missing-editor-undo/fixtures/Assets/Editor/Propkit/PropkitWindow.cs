using System.Collections.Generic;
using UnityEditor;
using UnityEngine;

namespace Propkit.Editor
{
    // Opened from Window > Propkit; docked next to the Inspector.
    public sealed class PropkitWindow : EditorWindow
    {
        private const float WallStep = 1.5f;

        private Vector2 scroll;

        [MenuItem("Window/Propkit")]
        private static void Open()
        {
            GetWindow<PropkitWindow>("Propkit");
        }

        private void OnEnable()
        {
            Selection.selectionChanged += Repaint;
            EditorApplication.hierarchyChanged += Repaint;
        }

        private void OnDisable()
        {
            Selection.selectionChanged -= Repaint;
            EditorApplication.hierarchyChanged -= Repaint;
        }

        private void OnGUI()
        {
            var props = FindProps();
            var selected = SelectedProps();

            using (new EditorGUILayout.HorizontalScope(EditorStyles.toolbar))
            {
                using (new EditorGUI.DisabledScope(selected.Count == 0))
                {
                    if (GUILayout.Button(new GUIContent("Duplicate", "Duplicate the selected props along the wall"), EditorStyles.toolbarButton))
                    {
                        DuplicateSelected(selected);
                    }
                    if (GUILayout.Button(new GUIContent("Delete", "Delete the selected props"), EditorStyles.toolbarButton))
                    {
                        DeleteSelected(selected);
                    }
                }
                GUILayout.FlexibleSpace();
            }

            if (props.Count == 0)
            {
                EditorGUILayout.HelpBox("No prop in this level yet. Drag a prefab from Assets/Props into the Scene view.", MessageType.Info);
                return;
            }

            scroll = EditorGUILayout.BeginScrollView(scroll);
            foreach (var prop in props)
            {
                PropRow.Draw(prop, selected.Contains(prop), OnRowContextMenu);
            }
            EditorGUILayout.EndScrollView();

            if (selected.Count > 0)
            {
                DrawProperties(selected);
            }
        }

        private void DrawProperties(List<GameObject> selected)
        {
            EditorGUILayout.Space();
            EditorGUILayout.LabelField(selected.Count == 1 ? selected[0].name : selected.Count + " props", EditorStyles.boldLabel);

            var first = selected[0].transform.position;
            EditorGUI.BeginChangeCheck();
            var position = EditorGUILayout.Vector3Field("Position", first);
            if (EditorGUI.EndChangeCheck())
            {
                var delta = position - first;
                foreach (var prop in selected)
                {
                    Undo.RecordObject(prop.transform, "Move Props");
                    prop.transform.position += delta;
                }
            }
        }

        private void OnRowContextMenu(GameObject prop)
        {
            var targets = new List<GameObject> { prop };
            var menu = new GenericMenu();
            menu.AddItem(new GUIContent("Duplicate"), false, () => DuplicateSelected(targets));
            menu.AddItem(new GUIContent("Delete"), false, () => DeleteSelected(targets));
            menu.ShowAsContext();
        }

        private void DuplicateSelected(List<GameObject> selected)
        {
            var copies = new List<Object>();
            foreach (var prop in selected)
            {
                var copy = Instantiate(prop, prop.transform.parent);
                copy.name = prop.name;
                copy.transform.position = prop.transform.position + prop.transform.right * WallStep;
                copies.Add(copy);
            }
            Selection.objects = copies.ToArray();
        }

        private void DeleteSelected(List<GameObject> selected)
        {
            foreach (var prop in selected)
            {
                Undo.DestroyObjectImmediate(prop);
            }
        }

        private static List<GameObject> FindProps()
        {
            var props = new List<GameObject>();
            foreach (var marker in FindObjectsOfType<PropMarker>())
            {
                props.Add(marker.gameObject);
            }
            props.Sort((a, b) => string.CompareOrdinal(a.name, b.name));
            return props;
        }

        private static List<GameObject> SelectedProps()
        {
            var props = new List<GameObject>();
            foreach (var selected in Selection.gameObjects)
            {
                if (selected.GetComponent<PropMarker>() != null) props.Add(selected);
            }
            return props;
        }
    }
}
