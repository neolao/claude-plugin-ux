export async function removeTag(id: string): Promise<void> {
  await fetch(`/api/tags/${id}`, { method: "DELETE" });
}

export async function restoreTag(id: string): Promise<void> {
  await fetch(`/api/tags/${id}/restore`, { method: "POST" });
}
