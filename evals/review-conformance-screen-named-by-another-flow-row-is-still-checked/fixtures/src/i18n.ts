const strings: Record<string, string> = {
  "reports.export": "Export",
  "reports.export.options": "Export options…",
  "reports.export.started": "Export started",
  "reports.export.failed": "Export failed. Try again.",
  "export.options.title": "Export options",
  "export.options.format": "Format",
  "export.options.columns": "Columns",
  "export.options.confirm": "Export",
  "export.options.cancel": "Cancel",
  "export.options.failed": "Export failed. Try again.",
  "export.options.retry": "Retry",
};

export function t(key: string): string {
  return strings[key] ?? key;
}
