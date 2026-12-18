import { ReactNode, useEffect, useRef } from "react";

// Inventory component: modal container; Esc closes, focus goes to the first control and back to the opener.
export function Dialog({
  open,
  title,
  onClose,
  children,
}: {
  open: boolean;
  title: string;
  onClose: () => void;
  children: ReactNode;
}) {
  const body = useRef<HTMLDivElement>(null);
  const opener = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (open) {
      opener.current = document.activeElement as HTMLElement | null;
      body.current?.querySelector<HTMLElement>("input, button")?.focus();
    } else {
      opener.current?.focus();
    }
  }, [open]);

  if (!open) return null;
  return (
    <div
      ref={body}
      role="dialog"
      aria-modal="true"
      aria-label={title}
      className="dialog"
      onKeyDown={(e) => {
        if (e.key === "Escape") onClose();
      }}
    >
      <h2>{title}</h2>
      {children}
    </div>
  );
}
