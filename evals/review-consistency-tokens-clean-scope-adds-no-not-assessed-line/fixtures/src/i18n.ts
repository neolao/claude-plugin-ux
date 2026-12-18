const strings: Record<string, string> = {
  "export.title": "Export this board",
  "export.run": "Export",
  "export.done": "Export ready — check your downloads.",
};

export function t(key: string): string {
  return strings[key] ?? key;
}
