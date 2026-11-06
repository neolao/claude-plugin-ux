export async function deleteNote(id: string): Promise<void> {
  await fetch(`/api/notes/${id}`, { method: "DELETE" });
}

export async function restoreNote(id: string): Promise<void> {
  await fetch(`/api/notes/${id}/restore`, { method: "POST" });
}
