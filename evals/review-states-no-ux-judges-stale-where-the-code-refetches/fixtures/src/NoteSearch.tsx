import { useState } from "react";
import { searchNotes, Note } from "./api";

export function NoteSearch() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<Note[] | null>(null);
  const [searching, setSearching] = useState(false);
  const [failed, setFailed] = useState(false);

  function run(q: string) {
    if (q.trim() === "") {
      setResults(null);
      setSearching(false);
      setFailed(false);
      return;
    }
    setSearching(true);
    setFailed(false);
    searchNotes(q)
      .then(setResults)
      .catch(() => setFailed(true))
      .finally(() => setSearching(false));
  }

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setQuery(e.target.value);
    run(e.target.value);
  }

  return (
    <section>
      <label>
        Search your notes
        <input type="search" value={query} onChange={handleChange} />
      </label>
      {searching && <p aria-busy="true">Searching…</p>}
      {failed && (
        <div role="alert">
          <p>The search failed.</p>
          <button onClick={() => run(query)}>Try again</button>
        </div>
      )}
      {results !== null && results.length === 0 && !failed && (
        <p>No note matches “{query}”. Try another word.</p>
      )}
      {results !== null && results.length > 0 && (
        <ul aria-busy={searching}>
          {results.map((n) => (
            <li key={n.id}>
              <a href={`/notes/${n.id}`}>{n.title}</a>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
