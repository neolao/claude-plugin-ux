import type { ReactNode } from "react";
import { Button } from "./Button";
import "./Dialog.css";

export function Dialog({ open, title, onClose, children }: { open: boolean; title: string; onClose: () => void; children: ReactNode }) {
  if (!open) return null;
  return (
    <div className="dialog-backdrop" onClick={onClose}>
      <div className="dialog" role="dialog" aria-modal="true" aria-labelledby="dialog-title" onClick={(e) => e.stopPropagation()}>
        <header className="dialog-header">
          <h2 id="dialog-title">{title}</h2>
          <Button size="sm" aria-label="Close" onClick={onClose}>×</Button>
        </header>
        {children}
      </div>
    </div>
  );
}
