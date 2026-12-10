import { useEffect, useMemo, useRef, useState } from "react";
import { Eraser, Search, X } from "lucide-react-native";
import { byRecent, getCatalog } from "@/lib/catalog";
import { RowList } from "@/components/V3";

const MENU_DESTINATIONS = [
  { label: "Blog", href: "/blog" },
  { label: "About", href: "/about" },
  { label: "Launcher", href: "/launcher" },
  { label: "Rainfall Health", href: "/projects/rainfall-health" },
  { label: "Artometrics", href: "/projects/artometrics" },
  { label: "Cardinal", href: "/projects/cardinal" },
  { label: "Pantheon", href: "/projects/pantheon" },
] as const;

const ext = (href: string) =>
  /^https?:/.test(href) ? { target: "_blank" as const, rel: "noopener noreferrer" } : {};

type Props = {
  open: boolean;
  onClose: () => void;
};

export function HomeMenuOverlay({ open, onClose }: Props) {
  const all = useMemo(() => getCatalog().sort(byRecent), []);
  const [q, setQ] = useState("");
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const t = window.setTimeout(() => inputRef.current?.focus(), 40);
    return () => {
      document.body.style.overflow = prev;
      window.clearTimeout(t);
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  const words = q.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const hits = words.length ? all.filter((item) => words.every((w) => item.text.includes(w))) : [];

  return (
    <div className="ksm-nfp-menu-overlay" role="dialog" aria-modal="true" aria-label="Site menu">
      <div className="v3-hub-bar ksm-nfp-menu-bar">
        <button type="button" className="v3-hub-box" onClick={onClose} aria-label="Close">
          <X size={18} color="currentColor" strokeWidth={1.6} />
          <span>Close</span>
        </button>
        <label className="v3-hub-box v3-hub-field">
          <Search size={18} color="currentColor" strokeWidth={1.6} />
          <input
            ref={inputRef}
            type="search"
            value={q}
            placeholder="Search"
            aria-label="Search posts and pages"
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
            inputRef.current?.focus();
          }}
        >
          <Eraser size={18} color="currentColor" strokeWidth={1.6} />
          <span>Clear</span>
        </button>
      </div>

      {words.length ? (
        <div className="ksm-nfp-menu-results">
          <p className="v3-hub-label" aria-live="polite">
            {hits.length} result{hits.length === 1 ? "" : "s"}
          </p>
          <RowList items={hits.slice(0, 24)} label="Results" />
        </div>
      ) : (
        <nav className="ksm-nfp-menu-grid" aria-label="Sections and projects">
          {MENU_DESTINATIONS.map((d) => (
            <a
              key={d.label}
              className="v3-hub-tile ksm-nfp-menu-tile"
              href={d.href}
              onClick={onClose}
              {...ext(d.href)}
            >
              <span>{d.label}</span>
            </a>
          ))}
        </nav>
      )}
    </div>
  );
}