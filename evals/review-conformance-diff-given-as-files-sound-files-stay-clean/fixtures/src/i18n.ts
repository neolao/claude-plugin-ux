const strings: Record<string, string> = {
  "board.rename.failed": "The board could not be renamed.",
};

export function t(key: string, params: Record<string, string | number> = {}): string {
  let text = strings[key] ?? key;
  for (const [name, value] of Object.entries(params)) text = text.replace(`{${name}}`, String(value));
  return text;
}
