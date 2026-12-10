import { useEffect, useState } from "react";
import { Menu, Moon, Sun, X } from "lucide-react-native";
import { getBlogPost, formatDateBar, formatDateBarIso } from "@/lib/content";
import { siteFlags } from "@/lib/visibility";
import { useTheme } from "@/lib/theme";
import { getHomeHeroSlides } from "@/lib/homeHeroSlides";
import { getHomeProjectTiles, type HomeProjectTile } from "@/lib/homepageFeed";
import { HomeHeroCarousel } from "@/components/HomeHeroCarousel.web";

const NAV_LINKS = [
  { href: "/blog", label: "Blog" },
  { href: "/about", label: "About" },
  { href: "/launcher", label: "Launcher" },
] as const;

function ThemeToggle() {
  const { mode, toggle } = useTheme();
  const Icon = mode === "dark" ? Sun : Moon;
  return (
    <button
      type="button"
      className="ksm-nfp-icon-btn"
      onClick={toggle}
      aria-label={mode === "dark" ? "Switch to light theme" : "Switch to dark theme"}
    >
      <Icon size={20} color="currentColor" strokeWidth={1.75} />
    </button>
  );
}

function ProjectTileCard({ tile }: { tile: HomeProjectTile }) {
  const body = (
    <>
      <span className="ksm-nfp-tile-bg" aria-hidden />
      <img className="ksm-nfp-tile-mark" src={tile.image} alt="" />
      <span className="ksm-nfp-tile-scrim ksm-nfp-tile-scrim--mark" />
      <span className="ksm-nfp-tile-title">{tile.title}</span>
      {tile.kind === "project-soon" ? (
        <span className="ksm-nfp-tile-soon">Coming soon</span>
      ) : null}
    </>
  );

  if (tile.kind === "project-link") {
    return (
      <a
        className={`ksm-nfp-tile ksm-nfp-tile--mark ksm-nfp-zine-surface ${tile.markClass ?? ""}`}
        href={tile.href}
        target="_blank"
        rel="noopener noreferrer"
      >
        {body}
      </a>
    );
  }

  return (
    <div
      className={`ksm-nfp-tile ksm-nfp-tile--mark ksm-nfp-zine-surface ${tile.markClass ?? ""} ksm-nfp-tile--soon`}
      aria-disabled="true"
    >
      {body}
    </div>
  );
}

export function HomeNewspaper() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [dateBar, setDateBar] = useState(() => formatDateBar());
  const [dateBarIso, setDateBarIso] = useState(() => formatDateBarIso());
  const featured = getBlogPost(siteFlags.featuredPost);
  const projectTiles = getHomeProjectTiles();

  useEffect(() => {
    setDateBar(formatDateBar());
    setDateBarIso(formatDateBarIso());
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

  const heroSlides = getHomeHeroSlides(featured);

  return (
    <div className="ksm-nfp ksm-nfp--weekly">
      <div className="ksm-nfp-datebar">
        <time dateTime={dateBarIso}>{dateBar}</time>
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

      <HomeHeroCarousel slides={heroSlides} />

      <section className="ksm-nfp-grid-section" aria-label="Projects">
        <div className="ksm-nfp-tile-grid">
          {projectTiles.map((tile) => (
            <ProjectTileCard key={tile.key} tile={tile} />
          ))}
        </div>
      </section>

      <footer className="ksm-nfp-foot" aria-label="Site">
        <a href="/blog">Blog</a>
        <a href="/about">About</a>
        <a href="/launcher">Launcher</a>
      </footer>
    </div>
  );
}