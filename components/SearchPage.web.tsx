import { useEffect, useMemo, useRef, useState } from "react";
import { Search, X } from "lucide-react-native";
import { RowList, SpeedDial, V3Icon, type DialItem } from "@/components/V3";
import { byRecent, getCatalog, KIND_FILTERS, type Kind } from "@/lib/catalog";

const JUMP: DialItem[] = [
  { id: "journal", title: "Journal", href: "/blog", icon: "journal" },
  { id: "projects", title: "Projects", href: "/projects", icon: "projects" },
  { id: "lab", title: "Lab", href: "/lab", icon: "lab" },
  { id: "library", title: "Library", href: "/library", icon: "library" },
];

export function SearchPage() {
  const all = useMemo(() => getCatalog().sort(byRecent), []);
  const [q, setQ] = useState("");
  const [kind, setKind] = useState<Kind | "all">("all");
  const input = useRef<HTMLInputElement | null>(null);
  useEffect(() => {
    const p = new URLSearchParams(window.location.search).get("q");
    if (p) setQ(p);
    if (window.innerWidth >= 700) input.current?.focus();
  }, []);
  const words = q.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const hits = all.filter(
    (item) => (kind === "all" || item.kind === kind) && words.every((w) => item.text.includes(w)),
  );
  return (
    <div className="v3-page">
      <h1 className="v3-h1">
        <V3Icon name="search" size={22} /> Search
      </h1>
      <label className="v3-search">
        <Search size={18} color="currentColor" strokeWidth={1.6} />
        <input
          ref={input}
          type="search"
          value={q}
          placeholder="Articles, videos, projects, lab"
          aria-label="Search the site"
          onChange={(e) => setQ(e.target.value)}
        />
        {q ? (
          <button type="button" className="v3-icon-btn v3-icon-btn--bare" aria-label="Clear search" onClick={() => setQ("")}>
            <X size={16} color="currentColor" strokeWidth={1.6} />
          </button>
        ) : null}
      </label>
      <div className="v3-chips" role="radiogroup" aria-label="Filter by type">
        {KIND_FILTERS.map((f) => (
          <button key={f.id} type="button" role="radio" aria-checked={kind === f.id} className="v3-chip" onClick={() => setKind(f.id)}>
            {f.label}
          </button>
        ))}
      </div>
      {!q ? <SpeedDial items={JUMP} label="Jump to" /> : null}
      <p className="v3-count" aria-live="polite">
        {q ? `${hits.length} result${hits.length === 1 ? "" : "s"}` : "Everything, newest first"}
      </p>
      <RowList items={hits.slice(0, 60)} label="Results" />
    </div>
  );
}
