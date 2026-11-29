import { EXPLORE_LINKS } from "@/data/explore";

export function ExploreUniverse({ compact = false }: { compact?: boolean }) {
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
