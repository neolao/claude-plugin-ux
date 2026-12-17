export interface Workspace { id: string; name: string }

export async function fetchWorkspaces(): Promise<Workspace[]> {
  const res = await fetch("/api/workspaces");
  if (!res.ok) throw new Error("workspaces");
  return res.json();
}
