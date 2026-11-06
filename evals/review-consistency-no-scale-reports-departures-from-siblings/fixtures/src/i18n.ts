const strings: Record<string, string> = {
  "note.title": "Notes",
  "note.delete": "Delete note",
  "note.deleted": "Note deleted",
  "invite.title": "Invite a colleague",
  "invite.revoke": "Revoke link",
  "invite.revoke.confirm": "Revoke this link?",
  "invite.send": "Send invite",
  "invite.sent": "Invite sent",
};

export function t(key: string): string {
  return strings[key] ?? key;
}
