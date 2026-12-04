import "./member-badge.css";

// Rendered next to an assignee's name on a task card.
export function MemberBadge({ initials }: { initials: string }) {
  return <span className="member-badge">{initials}</span>;
}
