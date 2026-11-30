import { Bird, Briefcase, Globe, Music, Play } from "lucide-react-native";
import { EXPLORE_LINKS } from "@/data/explore";

const ICONS: Record<string, typeof Globe> = { artometrics: Globe, youtube: Play, linkedin: Briefcase, cardinal: Bird, music: Music };

/** Sidebar version: one row of small icon links with tooltips. */
function ExploreIcons() {
  return (
    <nav className="v3-explore-icons" aria-label="Explore the universe">
      <p className="v2-section-label">Explore</p>
      <div className="v3-explore-icon-row">
        {EXPLORE_LINKS.filter((item) => item.href).map((item) => {
          const Icon = ICONS[item.id] ?? Globe;
          return (
            <a
              key={item.id}
              className="v3-explore-icon"
              href={item.href!}
              title={item.title}
              aria-label={item.title}
              data-tip={item.title}
              {...(item.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            >
              <Icon size={17} color="currentColor" strokeWidth={1.75} />
            </a>
          );
        })}
      </div>
    </nav>
  );
}

export function ExploreUniverse({ compact = false }: { compact?: boolean }) {
  if (compact) return <ExploreIcons />;
  return (
    <nav
      className={compact ? "v2-explore v2-explore--compact" : "v2-explore"}
      aria-label="Explore the universe"
    >
      <p className="v2-section-label">Explore the universe</p>
      <div className="v2-explore-grid">
        {EXPLORE_LINKS.map((item) => {
          const inner = (
            <>
              <img className="v2-explore-art" src={item.art} alt="" loading="lazy" />
              <span className="v2-explore-copy">
                <span className="v2-explore-title">{item.title}</span>
                {compact ? null : (
                  <span className="v2-explore-line">
                    {item.href ? item.line : "Link coming soon"}
                  </span>
                )}
              </span>
            </>
          );
          return item.href ? (
            <a
              key={item.id}
              className="v2-explore-tile v2-press"
              href={item.href}
              {...(item.external
                ? { target: "_blank", rel: "noopener noreferrer" }
                : {})}
            >
              {inner}
            </a>
          ) : (
            <span key={item.id} className="v2-explore-tile is-pending" aria-disabled="true">
              {inner}
            </span>
          );
        })}
      </div>
    </nav>
  );
}
