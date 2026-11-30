import { AppearanceButton } from "@/components/ThemeToggle";
import { useEffect, useMemo, useRef, useState } from "react";
import { Search, X, Eraser } from "lucide-react-native";
import { RowList, V3Icon, type V3IconName } from "@/components/V3";
import { byRecent, getCatalog } from "@/lib/catalog";

/** 3 x 4 grid of KSM destinations. */
const DESTINATIONS: { label: string; href: string; icon: V3IconName }[] = [
  { label: "Journal", href: "/blog", icon: "journal" },
  { label: "Projects", href: "/projects", icon: "projects" },
  { label: "Lab", href: "/lab", icon: "lab" },
  { label: "Library", href: "/library", icon: "library" },
  { label: "Videos", href: "/library?type=video", icon: "video" },
  { label: "Updates", href: "/library?type=update", icon: "update" },
  { label: "Cardinal", href: "/projects/cardinal", icon: "cardinal" },
  { label: "Gallery", href: "/gallery", icon: "gallery" },
  { label: "Moodboard", href: "/moodboard", icon: "moodboard" },
  { label: "About", href: "/about", icon: "about" },
  { label: "CV", href: "/cv", icon: "writing" },
  { label: "RSS", href: "/rss.xml", icon: "open" },
];

/** Universe: three quick links off-site. */
const UNIVERSE = [
  { label: "Artometrics", href: "https://artometrics.com" },
  { label: "YouTube", href: "https://www.youtube.com/@artometrics" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/kylesmcauliffe" },
];

/** Catalogue: Kyle's pieces plus Artometrics magazine covers (linking to artometrics.com). */
const CATALOGUE = [
  { label: "Cardinal", src: "/images/catalogue/cardinal.webp", href: "/projects/cardinal" },
  { label: "Franchise", src: "/images/catalogue/franchise.webp", href: "https://artometrics.com/franchise" },
  { label: "Steam", src: "/images/catalogue/steam.webp", href: "https://artometrics.com/steam" },
  { label: "Dodgers", src: "/images/catalogue/dodgers.webp", href: "https://artometrics.com/dodgers" },
  { label: "Pixar", src: "/images/catalogue/pixar.webp", href: "https://artometrics.com/pixar" },
  { label: "Anime", src: "/images/catalogue/anime.webp", href: "https://artometrics.com/anime" },
  { label: "Longevity", src: "/images/catalogue/longevity.webp", href: "https://artometrics.com/longevity" },
  { label: "Coffee", src: "/images/catalogue/coffee.webp", href: "https://artometrics.com/coffee" },
  { label: "Nuclear", src: "/images/catalogue/nuclear.webp", href: "https://artometrics.com/nuclear" },
];

const ext = (href: string) => (/^https?:/.test(href) ? { target: "_blank", rel: "noopener noreferrer" } : {});

/**
 * Search and menu hub, after the artometrics.com overlay:
 * [Close] [Search] [Clear], a 3x4 destination grid, Universe, and a sideways Catalogue.
 */
export function NavHub({ onClose, autoFocus = false }: { onClose: () => void; autoFocus?: boolean }) {
  const all = useMemo(() => getCatalog().sort(byRecent), []);
  const [q, setQ] = useState("");
  const input = useRef<HTMLInputElement | null>(null);
  useEffect(() => {
    const p = new URLSearchParams(window.location.search).get("q");
    if (p) setQ(p);
    if (autoFocus) window.setTimeout(() => input.current?.focus(), 30);
  }, [autoFocus]);
  const words = q.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const hits = words.length ? all.filter((item) => words.every((w) => item.text.includes(w))) : [];
  return (
    <div className="v3-hub">
      <div className="v3-hub-bar">
        <button type="button" className="v3-hub-box" onClick={onClose} aria-label="Close">
          <X size={18} color="currentColor" strokeWidth={1.6} />
          <span>Close</span>
        </button>
        <label className="v3-hub-box v3-hub-field">
          <Search size={18} color="currentColor" strokeWidth={1.6} />
          <input
            ref={input}
            type="search"
            value={q}
            placeholder="Search"
            aria-label="Search the site"
            enterKeyHint="search"
            onChange={(e) => setQ(e.target.value)}
          />
        </label>
        <button
          type="button"
          className="v3-hub-box"
          aria-label="Clear search"
          onClick={() => {
            setQ("");
            input.current?.focus();
          }}
        >
          <Eraser size={18} color="currentColor" strokeWidth={1.6} />
          <span>Clear</span>
        </button>
      </div>
      {words.length ? (
        <>
          <p className="v3-hub-label" aria-live="polite">
            {hits.length} result{hits.length === 1 ? "" : "s"}
          </p>
          <RowList items={hits.slice(0, 40)} label="Results" />
        </>
      ) : (
        <>
          <nav className="v3-hub-grid" aria-label="Destinations">
            {DESTINATIONS.map((d) => (
              <a key={d.label} className="v3-hub-tile" href={d.href} onClick={onClose} {...ext(d.href)}>
                <V3Icon name={d.icon} size={18} />
                <span>{d.label}</span>
              </a>
            ))}
          </nav>
          <AppearanceButton variant="hub" />
          <p className="v3-hub-label v3-center">Universe</p>
          <nav className="v3-hub-universe" aria-label="Universe">
            {UNIVERSE.map((u) => (
              <a key={u.label} className="v3-hub-tile" href={u.href} {...ext(u.href)}>
                <span>{u.label}</span>
              </a>
            ))}
          </nav>
          <p className="v3-hub-label">Catalogue</p>
          <div className="v3-hub-shelf" role="list" aria-label="Catalogue" tabIndex={0}>
            {CATALOGUE.map((c) => (
              <a key={c.label} role="listitem" className="v3-hub-cover" href={c.href} onClick={onClose} {...ext(c.href)}>
                <img src={c.src} alt="" loading="lazy" />
                <span>{c.label}</span>
              </a>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
