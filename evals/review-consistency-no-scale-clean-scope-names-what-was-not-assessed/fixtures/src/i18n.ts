const strings: Record<string, string> = {
  "note.title": "Notes",
  "note.delete": "Delete note",
  "note.deleted": "Note deleted",
  "tag.empty": "No tags yet. Add one from a note.",
  "tag.remove": "Remove tag",
  "tag.removed": "Tag removed",
};

export function t(key: string): string {
  return strings[key] ?? key;
}
