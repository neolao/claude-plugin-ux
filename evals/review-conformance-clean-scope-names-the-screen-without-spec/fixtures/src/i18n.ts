const strings: Record<string, string> = {
  "board.title.label": "Board name",
  "members.title": "Members",
  "members.empty": "Nobody has access to this board yet.",
};

export function t(key: string): string {
  return strings[key] ?? key;
}
