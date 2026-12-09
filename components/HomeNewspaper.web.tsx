import { useEffect, useState } from "react";
import { Menu, Lock, SunMoon, X } from "lucide-react-native";
import { getBlogPost, formatDateBar } from "@/lib/content";
import { siteFlags } from "@/lib/visibility";
import { postBanner } from "@/lib/banners";
import { useTheme } from "@/lib/theme";
import {
  getHomeSectionLabel,
  getHomeStoryRows,
  getHomeTiles,
  type HomeTile,
} from "@/lib/homepageFeed";

const NAV_LINKS = [
  { href: "/blog", label: "Blog" },
  { href: "/about", label: "About" },
  { href: "/launcher", label: "Launcher" },
] as const;

const TAGLINE = "essays · work · signal";

function ThemeToggle() {
  const { mode, toggle } = useTheme();
  return (
    <button
      type="button"
      className="ksm-nfp-icon-btn"
      onClick={toggle}
      aria-label={mode === "dark" ? "Switch to light theme" : "Switch to dark theme"}
    >
      <SunMoon size={20} color="currentColor" strokeWidth={1.75} />
    </button>
  );
}

function TileCard({ tile }: { tile: HomeTile }) {
  if (tile.kind === "locked") {
    return (
      <div className="ksm-nfp-tile ksm-nfp-tile--locked" aria-disabled="true">
        <img className="ksm-nfp-tile-img ksm-nfp-bw" src={tile.image} alt="" />
        <span className="ksm-nfp-tile-scrim" />
        <span className="ksm-nfp-tile-lock" aria-hidden>
          <Lock size={18} color="currentColor" strokeWidth={2} />
        </span>
        <span className="ksm-nfp-tile-title">{tile.title}</span>
        <span className="ksm-nfp-tile-soon">{tile.comingLabel}</span>
      </div>
    );
  }

  return (
    <a className="ksm-nfp-tile" href={tile.href}>
      <img className="ksm-nfp-tile-img" src={tile.image} alt="" />
      <span className="ksm-nfp-tile-scrim" />
      <span className="ksm-nfp-tile-title">{tile.title}</span>
    </a>
  );
}

export function HomeNewspaper() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [dateBar, setDateBar] = useState(() => formatDateBar());
  const featured = getBlogPost(siteFlags.featuredPost);
  const tiles = getHomeTiles();
  const sectionLabel = getHomeSectionLabel(tiles);
  const stories = getHomeStoryRows();

  useEffect(() => {
    setDateBar(formatDateBar());
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  if (!featured) {
    return (
      <div className="ksm-nfp">
        <p>Featured post not found. Check <code>featuredPost</code> in siteFlags.</p>
        <p>
          <a href="/blog">Blog</a>
        </p>
      </div>
    );
  }

  const heroSrc =
    featured.heroImage || postBanner(featured).src;
  const heroHref = `/blog/posts/${featured.slug}`;

  return (
    <div className="ksm-nfp ksm-nfp--weekly">
      <div className="ksm-nfp-datebar">
        <time dateTime={new Date().toISOString().slice(0, 10)}>{dateBar}</time>
      </div>

      <header className="ksm-nfp-top">
        <button
          type="button"
          className="ksm-nfp-icon-btn"
          aria-expanded={menuOpen}
          aria-controls="ksm-nfp-menu"
          aria-label={menuOpen ? "Close menu" : "Open section menu"}
          onClick={() => setMenuOpen((v) => !v)}
        >
          {menuOpen ? (
            <X size={22} color="currentColor" strokeWidth={1.75} />
          ) : (
            <Menu size={22} color="currentColor" strokeWidth={1.75} />
          )}
        </button>

        <div className="ksm-nfp-brand">
          <a href="/" className="ksm-wordmark ksm-nfp-wordmark" aria-label="Kyle McAuliffe home">
            K<span className="ksm-nfp-monogram-s">S</span>M
          </a>
          <p className="ksm-nfp-tagline">{TAGLINE}</p>
        </div>

        <ThemeToggle />
      </header>

      {menuOpen ? (
        <nav id="ksm-nfp-menu" className="ksm-nfp-menu" aria-label="Sections">
          {NAV_LINKS.map((item) => (
            <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>
              {item.label}
            </a>
          ))}
        </nav>
      ) : null}

      <a className="ksm-nfp-hero ksm-nfp-bleed ksm-nfp-shadow-box" href={heroHref}>
        <img className="ksm-nfp-hero-img" src={heroSrc} alt="" />
        <span className="ksm-nfp-hero-scrim ksm-nfp-hero-scrim--banner" aria-hidden />
        <div className="ksm-nfp-hero-copy">
          <h1 className="ksm-nfp-hero-title">{featured.title}</h1>
          {featured.description ? (
            <p className="ksm-nfp-hero-dek">{featured.description}</p>
          ) : null}
        </div>
      </a>

      {tiles.length ? (
        <section className="ksm-nfp-grid-section" aria-labelledby="ksm-nfp-grid-heading">
          <h2 id="ksm-nfp-grid-heading" className="ksm-nfp-grid-kicker">
            {sectionLabel} →
          </h2>
          <div className="ksm-nfp-tile-grid">
            {tiles.map((tile) => (
              <TileCard key={tile.key} tile={tile} />
            ))}
          </div>
        </section>
      ) : null}

      {stories.length ? (
        <section className="ksm-nfp-rows" aria-labelledby="ksm-nfp-rows-heading">
          <h2 id="ksm-nfp-rows-heading" className="visually-hidden">
            Recent articles
          </h2>
          <ul className="ksm-nfp-row-list">
            {stories.map((row) => (
              <li key={row.key}>
                <a className="ksm-nfp-row" href={row.href}>
                  <span className="ksm-nfp-row-text">
                    <span className="ksm-nfp-row-meta">
                      {row.section}
                      {row.dateLabel ? ` · ${row.dateLabel}` : ""}
                    </span>
                    <span className="ksm-nfp-row-headline">{row.title}</span>
                    <span className="ksm-nfp-row-byline">by {row.author}</span>
                  </span>
                  <img className="ksm-nfp-row-thumb" src={row.image} alt="" />
                </a>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {stories.length ? (
        <div className="ksm-nfp-featured-strip" role="presentation">
          <span>Featured Articles</span>
          <span>{stories.length} Articles</span>
        </div>
      ) : null}

      <footer className="ksm-nfp-foot" aria-label="Site">
        <a href="/blog">Blog</a>
        <a href="/about">About</a>
        <a href="/launcher">Launcher</a>
      </footer>
    </div>
  );
}