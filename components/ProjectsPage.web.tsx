import { useMemo, useState } from "react";
import { RowList, ShareRow, SpeedDial, V3Icon, type DialItem } from "@/components/V3";
import { getCatalog } from "@/lib/catalog";
import { projects } from "@/lib/projects";
import { projectBanner } from "@/lib/banners";

const FILTERS = ["All", "Games", "Writing", "Books", "Research", "Tools"] as const;

const DIALS: DialItem[] = [
  { id: "cardinal", title: "Cardinal", href: "/projects/cardinal", icon: "cardinal", art: projectBanner("cardinal").src },
  { id: "artometrics", title: "Artometrics", href: "/projects/artometrics", icon: "artometrics", art: "/images/banners/projects/artometrics.jpg" },
  { id: "dawn", title: "Dawn", href: "/projects/dawn", icon: "project" },
  { id: "pantheon", title: "Pantheon", href: "/projects/pantheon", icon: "project" },
];

/** Category dashboard: collage header, owner line, Share and Copy link, chips, dense rows. */
export function ProjectsPage() {
  const [tag, setTag] = useState<(typeof FILTERS)[number]>("All");
  const catalog = useMemo(() => getCatalog().filter((c) => c.kind === "project"), []);
  const tagsById = useMemo(() => Object.fromEntries(projects.map((p) => [`project-${p.id}`, p.tags ?? []])), []);
  const rows = catalog.filter((c) => tag === "All" || tagsById[c.id]?.includes(tag));
  const collage = catalog.filter((c) => c.art).slice(0, 4);
  return (
    <div className="v3-page">
      <header className="v3-dash">
        <div className="v3-collage" aria-hidden="true">
          {collage.map((c) => (
            <img key={c.id} src={c.art} alt="" />
          ))}
        </div>
        <div className="v3-dash-copy">
          <h1 className="v3-h1">
            <V3Icon name="projects" size={22} /> Projects
          </h1>
          <p className="v3-owner">Kyle McAuliffe · {catalog.length} projects</p>
          <ShareRow compact title="Projects · Kyle McAuliffe" path="/projects" />
        </div>
      </header>
      <SpeedDial items={DIALS} label="Featured projects" />
      <div className="v3-chips" role="radiogroup" aria-label="Filter projects">
        {FILTERS.map((f) => (
          <button key={f} type="button" role="radio" aria-checked={tag === f} className="v3-chip" onClick={() => setTag(f)}>
            {f}
          </button>
        ))}
      </div>
      <RowList items={rows} label="Projects" />
    </div>
  );
}
