import { useCallback, useEffect, useState } from "react";
import { fetchWorkspaces, Workspace } from "./api";

export function WorkspaceList({ currentId }: { currentId: string }) {
  const [workspaces, setWorkspaces] = useState<Workspace[] | null>(null);
  const [failed, setFailed] = useState(false);

  const load = useCallback(() => {
    setFailed(false);
    setWorkspaces(null);
    fetchWorkspaces().then(setWorkspaces).catch(() => setFailed(true));
  }, []);

  useEffect(load, [load]);

  if (failed) {
    return (
      <div role="alert">
        <p>Could not load your workspaces.</p>
        <button onClick={load}>Try again</button>
      </div>
    );
  }
  if (workspaces === null) return <p aria-busy="true">Loading workspaces…</p>;

  return (
    <ul>
      {workspaces.map((w) => (
        <li key={w.id}>
          <a href={`/w/${w.id}`} aria-current={w.id === currentId ? "page" : undefined}>
            {w.name}
          </a>
        </li>
      ))}
    </ul>
  );
}
