import { useEffect, useState } from "react";
import { X } from "lucide-react-native";
import { usePathname } from "expo-router";
import { useChrome } from "@/lib/chrome";
import { DeskSearch } from "@/components/DeskSearch";
import { ThemeToggle } from "@/components/ThemeToggle";
import { ALL_DIALS } from "@/data/dials";

/**
 * Idle search state: tasteful Prism & Pollen covers (Kyle's own, the
 * suggestive ones are left out) mixed with credited public-domain art.
 */
const IDLE_COVERS = [
  { src: "/images/search-idle/pp-dore.jpg", label: "Prism & Pollen · Doré", href: "/blog/posts/weekend-work-nov-27-29-2026" },
  { src: "/images/search-idle/search-idle-2.jpg", label: "Kandinsky · Composition VIII", href: "/gallery#banner-art" },
  { src: "/images/search-idle/pp-cyanotype.jpg", label: "Prism & Pollen · Cyanotype", href: "/blog/posts/weekend-work-nov-27-29-2026" },
  { src: "/images/search-idle/search-idle-1.jpg", label: "Hokusai · The Great Wave", href: "/gallery#banner-art" },
  { src: "/images/search-idle/pp-halftone.jpg", label: "Prism & Pollen · Halftone", href: "/blog/posts/weekend-work-nov-27-29-2026" },
  { src: "/images/search-idle/search-idle-3.jpg", label: "af Klint · The Ten Largest", href: "/gallery#banner-art" },
];

export function MenuOverlay() {
  const { menuOpen, setMenuOpen } = useChrome();
  const pathname = usePathname();
  const [query, setQuery] = useState("");
  const searching = query.trim().length > 0;

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname, setMenuOpen]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [menuOpen, setMenuOpen]);

  if (!menuOpen) return null;

  return (
    <div className="ksm-menu" role="dialog" aria-modal="true" aria-label="Menu">
      <button
        type="button"
        className="ksm-menu-backdrop"
        aria-label="Close menu"
        onClick={() => setMenuOpen(false)}
      />
      <div className="ksm-lava-grain" aria-hidden="true" />
      <div className="ksm-menu-panel">
        <div className="ksm-menu-head">
          <p className="ksm-wordmark ksm-wordmark--masthead">KSM</p>
          <div className="ksm-menu-head-actions">
            <ThemeToggle compact />
            <button
              type="button"
              className="ksm-topbar-btn"
              aria-label="Close menu"
              onClick={() => setMenuOpen(false)}
            >
              <X size={22} color="currentColor" strokeWidth={1.75} />
            </button>
          </div>
        </div>
        <div className="ksm-menu-search v2-menu-search">
          <DeskSearch placeholder="Search the site" inline onQueryChange={setQuery} />
        </div>
        {searching ? null : (
          <>
            <p className="v2-section-label">Featured</p>
            <div className="v2-idle-covers">
              {IDLE_COVERS.map((cover) => (
                <a key={cover.src} className="v2-idle-cover v2-press" href={cover.href} onClick={() => setMenuOpen(false)}>
                  <img src={cover.src} alt="" loading="lazy" />
                  <span>{cover.label}</span>
                </a>
              ))}
            </div>
          </>
        )}
        {searching ? null : <>
        <p className="ksm-menu-label">Go to</p>
        <nav className="ksm-menu-grid" aria-label="Destinations">
          {ALL_DIALS.map((item) => (
            <a
              key={item.id}
              className="ksm-dial"
              href={item.href}
              onClick={() => setMenuOpen(false)}
            >
              <span className="ksm-dial-art">
                {item.art ? <img src={item.art} alt="" /> : <span className="ksm-dial-fallback">{item.title[0]}</span>}
              </span>
              <span className="ksm-dial-title">{item.title}</span>
            </a>
          ))}
        </nav>
        </>}
      </div>
    </div>
  );
}
