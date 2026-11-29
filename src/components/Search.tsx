import { useState } from "react";
import { Link } from "react-router-dom";
import { Search as SearchIcon, X } from "lucide-react";
import { sections } from "../app/navigation";
export function Search({ close }: { close: () => void }) {
  const [query, setQuery] = useState("");
  const results = sections.filter((s) =>
    (s.title + " " + s.group)
      .toLowerCase()
      .includes(query.trim().toLowerCase()),
  );
  return (
    <>
      <div className="search-row">
        <SearchIcon size={19} />
        <input
          autoFocus
          placeholder="Search sections…"
          aria-label="Search sections"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button onClick={close} aria-label="Close search">
          <X size={18} />
        </button>
      </div>
      <nav className="results" aria-label="Search results">
        {results.map((s) => (
          <Link to={s.path} key={s.path} onClick={close}>
            <s.icon size={17} />
            {s.title}
            <small>{s.group}</small>
          </Link>
        ))}
        {!results.length && <p>No matching sections.</p>}
      </nav>
    </>
  );
}
