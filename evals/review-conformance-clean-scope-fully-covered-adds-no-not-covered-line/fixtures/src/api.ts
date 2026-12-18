export async function saveBoardTitle(boardId: string, title: string): Promise<void> {
  await fetch(`/api/boards/${boardId}/title`, { method: "PUT", body: title });
}
