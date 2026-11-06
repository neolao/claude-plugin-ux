export async function sendInvite(noteId: string): Promise<void> {
  await fetch(`/api/notes/${noteId}/invites`, { method: "POST" });
}

export async function revokeInvite(noteId: string): Promise<void> {
  await fetch(`/api/notes/${noteId}/invites`, { method: "DELETE" });
}
