import { useMemo, useState } from "react";
import { RowList, ShareRow, V3Icon, type V3IconName } from "@/components/V3";
import { byRecent, getCatalog, KIND_FILTERS, type Kind } from "@/lib/catalog";

/** Category dashboard: 2x2 collage, big title, owner line, Share and Copy link, chips, dense rows. */
export function CategoryPage({
  title,
  icon,
  path,
  kinds,
  line,
}: {
  title: string;
  icon: V3IconName;
  path: string;
  kinds: Kind[];
  line?: string;
}) {
  const items = useMemo(() => getCatalog().filter((c) => kinds.includes(c.kind)).sort(byRecent), [kinds]);
  const [kind, setKind] = useState<Kind | "all">("all");
  const rows = items.filter((c) => kind === "all" || c.kind === kind);
  const collage = items.filter((c) => c.art).slice(0, 4);
  const chips = KIND_FILTERS.filter((f) => f.id === "all" || kinds.includes(f.id as Kind));
  return (
    <div className="v3-page">
      <header className="v3-dash">
        <div className="v3-collage" aria-hidden="true">
          {collage.length >= 4 ? (
            collage.map((c) => <img key={c.id} src={c.art} alt="" />)
          ) : (
            <span className="v3-collage-icon">
              <V3Icon name={icon} size={40} />
            </span>
          )}
        </div>
        <div className="v3-dash-copy">
          <h1 className="v3-h1">
            <V3Icon name={icon} size={22} /> {title}
          </h1>
          <p className="v3-owner">
            Kyle McAuliffe · {items.length} {items.length === 1 ? "piece" : "pieces"}
            {line ? ` · ${line}` : ""}
          </p>
          <ShareRow compact title={`${title} · Kyle McAuliffe`} path={path} />
        </div>
      </header>
      {chips.length > 2 ? (
        <div className="v3-chips" role="radiogroup" aria-label={`Filter ${title}`}>
          {chips.map((f) => (
            <button key={f.id} type="button" role="radio" aria-checked={kind === f.id} className="v3-chip" onClick={() => setKind(f.id)}>
              {f.label}
            </button>
          ))}
        </div>
      ) : null}
      <RowList items={rows} label={title} />
    </div>
  );
}
