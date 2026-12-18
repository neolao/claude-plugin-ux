export type Format = "csv" | "xlsx";
export type Column = "Sales" | "Refunds" | "Tax";
export type Choices = { format: Format; columns: Column[] };

export const COLUMNS: Column[] = ["Sales", "Refunds", "Tax"];
export const DEFAULT_CHOICES: Choices = { format: "csv", columns: COLUMNS };

export async function exportMonth(month: string, choices: Choices): Promise<void> {
  const query = new URLSearchParams({ format: choices.format, columns: choices.columns.join(",") });
  const res = await fetch(`/api/reports/${month}/export?${query}`);
  if (!res.ok) throw new Error(`export failed: ${res.status}`);
  const url = URL.createObjectURL(await res.blob());
  const link = document.createElement("a");
  link.href = url;
  link.download = `report-${month}.${choices.format}`;
  link.click();
  URL.revokeObjectURL(url);
}
