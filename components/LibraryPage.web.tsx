import { useEffect, useMemo, useState } from "react";
import { ArrowDownUp } from "lucide-react-native";
import { RowList, V3Icon, ViewToggle } from "@/components/V3";
import { byRecent, getCatalog, KIND_FILTERS, type Kind } from "@/lib/catalog";

export function LibraryPage() {
  const all = useMemo(() => getCatalog(), []);
  const [kind, setKind] = useState<Kind | "all">("all");
  const [sort, setSort] = useState<"recent" | "az">("recent");
  const [grid, setGrid] = useState(false);
  useEffect(() => {
    const t = new URLSearchParams(window.location.search).get("type");
    if (t && ["article", "video", "update", "project", "lab", "art"].includes(t)) setKind(t as Kind);
  }, []);
  const items = all
    .filter((item) => kind === "all" || item.kind === kind)
    .sort(sort === "recent" ? byRecent : (a, b) => a.title.localeCompare(b.title));
  return (
    <div className="v3-page">
      <h1 className="v3-h1">
        <V3Icon name="library" size={22} /> Library
      </h1>
      <div className="v3-chips" role="radiogroup" aria-label="Filter by type">
        {KIND_FILTERS.map((f) => (
          <button key={f.id} type="button" role="radio" aria-checked={kind === f.id} className="v3-chip" onClick={() => setKind(f.id)}>
            {f.label}
          </button>
        ))}
      </div>
      <div className="v3-toolbar">
        <button type="button" className="v3-chip v3-chip--plain" onClick={() => setSort(sort === "recent" ? "az" : "recent")}>
          <ArrowDownUp size={14} color="currentColor" strokeWidth={1.6} />
          {sort === "recent" ? "Recent activity" : "A to Z"}
        </button>
        <span className="v3-count">{items.length} items</span>
        <ViewToggle grid={grid} setGrid={setGrid} />
      </div>
      <RowList items={items} grid={grid} label="Library" />
    </div>
  );
}
