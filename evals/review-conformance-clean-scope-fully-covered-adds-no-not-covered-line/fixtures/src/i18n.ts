const strings: Record<string, string> = {
  "board.title.label": "Board name",
};

export function t(key: string): string {
  return strings[key] ?? key;
}
