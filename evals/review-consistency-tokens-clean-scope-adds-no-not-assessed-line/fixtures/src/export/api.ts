export async function exportBoard(boardId: string, format: "csv" | "json"): Promise<void> {
  await fetch(`/api/boards/${boardId}/export?format=${format}`, { method: "POST" });
}
