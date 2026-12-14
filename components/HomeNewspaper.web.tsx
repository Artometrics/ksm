import { useEffect, useState } from "react";
import { Menu, Moon, Sun } from "lucide-react-native";
import { getBlogPost } from "@/lib/content";
import { siteFlags } from "@/lib/visibility";
import { useTheme } from "@/lib/theme";
import { getHomeHeroSlides } from "@/lib/homeHeroSlides";
import { getHomeProjectTiles, type HomeProjectTile } from "@/lib/homepageFeed";
import { HomeHeroCarousel } from "@/components/HomeHeroCarousel.web";
import { HomeMenuOverlay } from "@/components/HomeMenuOverlay.web";
import { NfpGrainShaderAccent } from "@/components/NfpGrainShaderAccent";
import { nfpTileMarkSrc } from "@/lib/nfpTileMarks";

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
  return (
    <a
      className={`ksm-nfp-tile ksm-nfp-tile--mark ksm-nfp-tile--logo-only ksm-nfp-zine-surface ${tile.markClass ?? ""}`}
      href={tile.href}
      aria-label={tile.title}
    >
      <span className="ksm-nfp-tile-bg" aria-hidden />
      {tile.markId ? (
        <img className="ksm-nfp-tile-mark" src={nfpTileMarkSrc(tile.markId)} alt="" />
      ) : tile.letterMark ? (
        <span className={`ksm-nfp-tile-letter ${tile.letterClass ?? ""}`} aria-hidden>
          {tile.letterMark}
        </span>
      ) : tile.image ? (
        <img className="ksm-nfp-tile-mark" src={tile.image} alt="" />
      ) : null}
    </a>
  );
}

export function HomeNewspaper() {
  const [menuOpen, setMenuOpen] = useState(false);
  const featured = getBlogPost(siteFlags.featuredPost);
  const projectTiles = getHomeProjectTiles();
  const projectTileRows = [projectTiles.slice(0, 2), projectTiles.slice(2, 4)];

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
    <>
      <div className="ksm-nfp ksm-nfp--weekly ksm-nfp--fit-screen ksm-nfp--with-grain">
        <NfpGrainShaderAccent />
        <header className="ksm-nfp-top">
          <button
            type="button"
            className="ksm-nfp-icon-btn"
            aria-expanded={menuOpen}
            aria-controls="ksm-nfp-menu-overlay"
            aria-label="Open section menu"
            onClick={() => setMenuOpen(true)}
          >
            <Menu size={22} color="currentColor" strokeWidth={1.75} />
          </button>

          <div className="ksm-nfp-brand">
            <a href="/" className="ksm-wordmark ksm-nfp-wordmark" aria-label="Kyle McAuliffe home">
              K<span className="ksm-nfp-monogram-s">S</span>M
            </a>
          </div>

          <ThemeToggle />
        </header>

        <div className="ksm-nfp-home-body">
          <HomeHeroCarousel slides={heroSlides} />

          <section className="ksm-nfp-grid-section" aria-label="Projects">
            <div className="ksm-nfp-tile-grid">
              {projectTileRows.map((row, rowIndex) => (
                <div key={rowIndex} className="ksm-nfp-tile-row">
                  {row.map((tile) => (
                    <ProjectTileCard key={tile.key} tile={tile} />
                  ))}
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>

      <HomeMenuOverlay open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}