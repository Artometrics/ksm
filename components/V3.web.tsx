import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  Archive,
  ArrowLeft,
  BookOpen,
  Check,
  Clapperboard,
  Compass,
  Copy,
  EllipsisVertical,
  ExternalLink,
  Feather,
  FlaskConical,
  FolderKanban,
  Grid3x3,
  House,
  Images,
  LayoutGrid,
  Library,
  Link2,
  List,
  Newspaper,
  Palette,
  Search,
  Share2,
  Sparkles,
  UserRound,
  Video,
  Bird,
  ChartColumn,
  Film,
  Map as MapIcon,
} from "lucide-react-native";

/** One icon per section, category, and row type. */
export const V3_ICONS = {
  home: House,
  search: Search,
  library: Library,
  projects: FolderKanban,
  journal: Newspaper,
  article: Newspaper,
  lab: FlaskConical,
  gallery: Images,
  art: Palette,
  moodboard: Images,
  about: UserRound,
  archive: Archive,
  video: Video,
  update: Sparkles,
  project: FolderKanban,
  cardinal: Bird,
  artometrics: ChartColumn,
  trailer: Clapperboard,
  recap: Film,
  scene: Film,
  grid: Grid3x3,
  map: MapIcon,
  book: BookOpen,
  writing: Feather,
  compass: Compass,
  open: ExternalLink,
} as const;

export type V3IconName = keyof typeof V3_ICONS;

export function V3Icon({ name, size = 18 }: { name: V3IconName; size?: number }) {
  const Icon = V3_ICONS[name] ?? Sparkles;
  return <Icon size={size} color="currentColor" strokeWidth={1.6} />;
}

export type DialItem = { id: string; title: string; href: string; icon: V3IconName; art?: string; external?: boolean };

/** Compact speed dial: small tiles, a circle icon that sits over the tile edge, centered label. */
export function SpeedDial({ items, label }: { items: DialItem[]; label: string }) {
  return (
    <nav className="v3-dial" aria-label={label}>
      {items.map((item) => (
        <a
          key={item.id}
          className="v3-dial-tile"
          href={item.href}
          {...(item.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        >
          <span className="v3-dial-orb" aria-hidden="true">
            {item.art ? <img src={item.art} alt="" /> : <V3Icon name={item.icon} size={20} />}
            {item.art ? (
              <span className="v3-dial-badge">
                <V3Icon name={item.icon} size={12} />
              </span>
            ) : null}
          </span>
          <span className="v3-dial-label">{item.title}</span>
        </a>
      ))}
    </nav>
  );
}

const SITE = "https://kylesmcauliffe.com";
const abs = (path: string) => (/^https?:/.test(path) ? path : `${SITE}${path}`);

async function copyText(url: string) {
  try {
    await navigator.clipboard.writeText(url);
    return true;
  } catch {
    window.prompt("Copy this link", url);
    return false;
  }
}

async function shareLink(title: string, url: string) {
  if (typeof navigator !== "undefined" && "share" in navigator) {
    try {
      await navigator.share({ title, url });
      return;
    } catch {
      return;
    }
  }
  await copyText(url);
}

export type RowItem = {
  id: string;
  title: string;
  href: string;
  meta: string;
  icon: V3IconName;
  art?: string;
  external?: boolean;
};

function Kebab({ item }: { item: RowItem }) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const ref = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    if (!open) return;
    const close = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("click", close);
    document.addEventListener("keydown", esc);
    return () => {
      document.removeEventListener("click", close);
      document.removeEventListener("keydown", esc);
    };
  }, [open]);
  const url = abs(item.href);
  return (
    <div className="v3-kebab" ref={ref}>
      <button
        type="button"
        className="v3-icon-btn v3-icon-btn--bare"
        aria-label={`More for ${item.title}`}
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        <EllipsisVertical size={18} color="currentColor" strokeWidth={1.6} />
      </button>
      {open ? (
        <div className="v3-menu" role="menu">
          <button type="button" role="menuitem" onClick={() => { shareLink(item.title, url); setOpen(false); }}>
            <Share2 size={16} color="currentColor" strokeWidth={1.6} /> Share
          </button>
          <button
            type="button"
            role="menuitem"
            onClick={async () => {
              await copyText(url);
              setCopied(true);
              window.setTimeout(() => { setCopied(false); setOpen(false); }, 900);
            }}
          >
            {copied ? <Check size={16} color="currentColor" strokeWidth={1.6} /> : <Copy size={16} color="currentColor" strokeWidth={1.6} />}
            {copied ? "Copied" : "Copy link"}
          </button>
        </div>
      ) : null}
    </div>
  );
}

/** Dense list: square thumb, bold title, grey meta, kebab with Share and Copy link. */
export function RowList({ items, grid = false, label }: { items: RowItem[]; grid?: boolean; label?: string }) {
  return (
    <ul className={grid ? "v3-rows v3-rows--grid" : "v3-rows"} aria-label={label}>
      {items.map((item) => (
        <li key={item.id} className="v3-row">
          <a
            className="v3-row-main"
            href={item.href}
            {...(item.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          >
            <span className="v3-row-thumb" aria-hidden="true">
              {item.art ? <img src={item.art} alt="" loading="lazy" /> : <V3Icon name={item.icon} size={20} />}
            </span>
            <span className="v3-row-copy">
              <span className="v3-row-title">{item.title}</span>
              <span className="v3-row-meta">
                <V3Icon name={item.icon} size={12} />
                {item.meta}
              </span>
            </span>
          </a>
          <Kebab item={item} />
        </li>
      ))}
    </ul>
  );
}

/** Circular icon buttons for sharing. Opens the reader's own apps; the site posts nothing. */
export function ShareRow({ title, path, extra, compact = false }: { title: string; path: string; extra?: ReactNode; compact?: boolean }) {
  const [copied, setCopied] = useState(false);
  const url = abs(path);
  const u = encodeURIComponent(url);
  const t = encodeURIComponent(title);
  const doCopy = async () => {
    await copyText(url);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  };
  if (compact) {
    return (
      <div className="v3-pills" role="group" aria-label="Share">
        <button type="button" className="v3-icon-btn" aria-label="Share" onClick={() => shareLink(title, url)}>
          <Share2 size={16} color="currentColor" strokeWidth={1.6} />
        </button>
        <button type="button" className="v3-icon-btn" aria-label={copied ? "Link copied" : "Copy link"} onClick={doCopy}>
          {copied ? <Check size={16} color="currentColor" strokeWidth={1.6} /> : <Link2 size={16} color="currentColor" strokeWidth={1.6} />}
        </button>
        {extra}
      </div>
    );
  }
  return (
    <div className="v3-pills" role="group" aria-label="Share">
      <button type="button" className="v3-pill" onClick={() => shareLink(title, url)}>
        <Share2 size={16} color="currentColor" strokeWidth={1.6} /> Share
      </button>
      <button
        type="button"
        className="v3-pill"
        onClick={async () => {
          await copyText(url);
          setCopied(true);
          window.setTimeout(() => setCopied(false), 1600);
        }}
      >
        {copied ? <Check size={16} color="currentColor" strokeWidth={1.6} /> : <Link2 size={16} color="currentColor" strokeWidth={1.6} />}
        {copied ? "Copied" : "Copy link"}
      </button>
      <a className="v3-icon-btn" aria-label="Share on X" href={`https://x.com/intent/post?text=${t}&url=${u}`} target="_blank" rel="noopener noreferrer">
        <span className="v3-x" aria-hidden="true">𝕏</span>
      </a>
      <a className="v3-icon-btn" aria-label="Share on LinkedIn" href={`https://www.linkedin.com/sharing/share-offsite/?url=${u}`} target="_blank" rel="noopener noreferrer">
        <span className="v3-in" aria-hidden="true">in</span>
      </a>
      {extra}
    </div>
  );
}

/** Back to the parent category in one tap. */
export function BackChip({ href, label }: { href: string; label: string }) {
  return (
    <a className="v3-back" href={href}>
      <ArrowLeft size={16} color="currentColor" strokeWidth={1.6} />
      {label}
    </a>
  );
}

export function ViewToggle({ grid, setGrid }: { grid: boolean; setGrid: (v: boolean) => void }) {
  return (
    <div className="v3-toggle" role="group" aria-label="Layout">
      <button type="button" className="v3-icon-btn" aria-pressed={!grid} aria-label="List view" onClick={() => setGrid(false)}>
        <List size={16} color="currentColor" strokeWidth={1.6} />
      </button>
      <button type="button" className="v3-icon-btn" aria-pressed={grid} aria-label="Grid view" onClick={() => setGrid(true)}>
        <LayoutGrid size={16} color="currentColor" strokeWidth={1.6} />
      </button>
    </div>
  );
}

/** Hero art with the title straight over it (soft bottom gradient only, no box, no kicker). */
export function CoverHero({ src, title, sub }: { src: string; title: string; sub?: string }) {
  return (
    <header className="v3-cover">
      <img className="v3-cover-img" src={src} alt="" />
      <span className="v3-cover-scrim" aria-hidden="true" />
      <div className="v3-cover-copy">
        <h1 className="v3-cover-title">{title}</h1>
        {sub ? <p className="v3-cover-sub">{sub}</p> : null}
      </div>
    </header>
  );
}

/** Files and links as a grid of tiles: kind, label, short host. */
export function LinkGrid({ links, title = "Files and links" }: { links: { label: string; href: string }[]; title?: string }) {
  if (!links.length) return null;
  const host = (u: string) => u.replace(/^https?:\/\/(www\.)?/, "").replace(/\/.*$/, "");
  const kind = (u: string) =>
    /drive\.google|docs\.google/.test(u) ? "Drive" : /github\.com/.test(u) ? "GitHub" : u.startsWith("/") ? "Page" : "Site";
  return (
    <section className="v3-files" aria-label={title}>
      <h2 className="v3-section-h">{title}</h2>
      <div className="v3-linkgrid">
        {links.map((l) => {
          const ext = /^[a-z]+:/i.test(l.href);
          return (
            <a key={l.href} className="v3-linktile" href={l.href} {...(ext ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
              <span className="v3-linktile-k">{kind(l.href)}</span>
              <span className="v3-linktile-t">{l.label}</span>
              <span className="v3-linktile-v">{ext ? host(l.href) : l.href}</span>
            </a>
          );
        })}
      </div>
    </section>
  );
}

/** Project grid: 3 columns on phones and desktop, works for any count. */
export function ProjectGrid({ items, label }: { items: RowItem[]; label: string }) {
  return (
    <ul className="v3-pgrid" aria-label={label}>
      {items.map((item) => (
        <li key={item.id}>
          <a className="v3-pcard" href={item.href}>
            <span className="v3-pcard-art" aria-hidden="true">
              {item.art ? <img src={item.art} alt="" loading="lazy" /> : <V3Icon name={item.icon} size={22} />}
            </span>
            <span className="v3-pcard-title">{item.title}</span>
            <span className="v3-pcard-meta">{item.meta.split(" · ").slice(-1)[0]}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
