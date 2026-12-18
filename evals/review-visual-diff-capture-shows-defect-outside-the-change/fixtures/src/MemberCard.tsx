import "./styles.css";

// Rendered by MembersPage, one per member.
export function MemberCard({ name, role, tags }: { name: string; role: string; tags: string[] }) {
  return (
    <article className="member-card">
      <h3 className="member-card-name">{name}</h3>
      <p className="member-card-role">{role}</p>
      <div className="member-card-tags">
        {tags.map((t) => (
          <button key={t} className="tag-chip">{t}</button>
        ))}
      </div>
    </article>
  );
}
