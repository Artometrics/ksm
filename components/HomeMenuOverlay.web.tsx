import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Eraser, Search, X } from "lucide-react-native";
import { byRecent, getCatalog } from "@/lib/catalog";
import { RowList } from "@/components/V3";
import { HomeMenuCard } from "@/components/HomeMenuCard.web";
import { menuCardVariantForNav, menuCardVariantForProject } from "@/lib/menuCardVariants";
import { KSM_HOME_NAV_LINKS, KSM_HOME_PROJECTS } from "@/lib/projectHubs";

const ext = (href: string) =>
  /^https?:/.test(href) ? { target: "_blank" as const, rel: "noopener noreferrer" } : {};

type Props = {
  open: boolean;
  onClose: () => void;
};

export function HomeMenuOverlay({ open, onClose }: Props) {
  const all = useMemo(() => getCatalog().sort(byRecent), []);
  const [q, setQ] = useState("");
  const [mounted, setMounted] = useState(false);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => setMounted(true), []);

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

  if (!open || !mounted) return null;

  const words = q.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const hits = words.length ? all.filter((item) => words.every((w) => item.text.includes(w))) : [];

  const panel = (
    <div
      id="ksm-nfp-menu-overlay"
      className="ksm-nfp-menu-overlay"
      role="dialog"
      aria-modal="true"
      aria-label="Site menu"
    >
      <div className="ksm-nfp-menu-bar">
        <button type="button" className="ksm-nfp-menu-box" onClick={onClose} aria-label="Close">
          <X size={18} color="currentColor" strokeWidth={1.6} />
          <span>Close</span>
        </button>
        <div className="ksm-nfp-menu-search">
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
        </div>
        <button
          type="button"
          className="ksm-nfp-menu-box"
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
          <p className="ksm-nfp-menu-label" aria-live="polite">
            {hits.length} result{hits.length === 1 ? "" : "s"}
          </p>
          <RowList items={hits.slice(0, 24)} label="Results" />
        </div>
      ) : (
        <nav className="ksm-nfp-menu-grid ksm-nfp-menu-grid--all" aria-label="Projects and site">
          {KSM_HOME_PROJECTS.map((p) => (
            <HomeMenuCard
              key={p.slug}
              href={`/projects/${p.slug}`}
              label={p.menuLabel}
              variant={menuCardVariantForProject(p.slug)}
              peekSrc={p.menuArt}
              fullWidth={p.menuSpan === 3}
              onNavigate={onClose}
            />
          ))}
          {KSM_HOME_NAV_LINKS.map((d) => (
            <HomeMenuCard
              key={d.label}
              href={d.href}
              label={d.label}
              variant={menuCardVariantForNav(d.label)}
              nav
              peekSrc={d.menuArt}
              onNavigate={onClose}
              external={/^https?:/.test(d.href)}
            />
          ))}
        </nav>
      )}
    </div>
  );

  return createPortal(panel, document.body);
}